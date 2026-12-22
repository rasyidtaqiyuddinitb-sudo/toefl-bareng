const crypto = require('crypto');
const express = require('express');
const fs = require('fs');
const path = require('path');

// Load local .env if present (safe no-op in hosted environments)
if (typeof process.loadEnvFile === 'function' && fs.existsSync(path.join(__dirname, '.env'))) {
  try { process.loadEnvFile(path.join(__dirname, '.env')); } catch (e) { /* ignore */ }
}

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const TTS_CACHE_DIR = path.join(__dirname, '.tts-cache');
const MAX_MEM_CACHE = 80;
const memCache = new Map();

const POLA_WANITA = /^(woman|female|girl|lady|mother|mom|sister|ms\.?|mrs\.?|miss|she|sara|sarah|anna|emily|lisa|maria|claire|rachel|elena|maya|julia|sophia|kate|amy|nina|linda|hannah|grace|olivia|chloe|jenny|aria|ava|emma|michelle|student\s*b|receptionist|librarian|advisor)\b/i;
const POLA_PRIA = /^(man|male|boy|gentleman|father|dad|brother|mr\.?|he|john|david|mark|tom|alex|michael|mike|james|daniel|ben|sam|ryan|kevin|chris|peter|paul|robert|brian|andrew|davis|eric|guy|roger|steffan|christopher|jason|lucas|noah|student\s*a|professor|officer)\b/i;
const FEMALE_VOICES = ['Kore', 'Zephyr'];
const MALE_VOICES = ['Puck', 'Charon', 'Fenrir'];

let audioAiPromise = null;
function getAudioAi() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  if (!audioAiPromise) {
    audioAiPromise = import('@google/genai').then(({ GoogleGenAI }) =>
      new GoogleGenAI({
        apiKey,
        apiVersion: 'v1beta',
        httpOptions: {
          headers: { 'User-Agent': 'aistudio-build' },
        },
      })
    );
  }
  return audioAiPromise;
}

function stableIndex(seed, modulo) {
  const h = crypto.createHash('sha256').update(seed).digest();
  return h[0] % modulo;
}

function detectGender(name, index) {
  if (name) {
    if (POLA_WANITA.test(name)) return 'female';
    if (POLA_PRIA.test(name)) return 'male';
  }
  return index % 2 === 0 ? 'female' : 'male';
}

function parseDialogue(text) {
  const lines = String(text || '')
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const turns = [];
  const speakerOrder = [];

  for (const line of lines) {
    const match = line.match(/^([A-Z][A-Za-z.]*(?: [A-Z0-9][A-Za-z0-9.]*)?):\s*(.+)$/);
    if (match) {
      const speaker = match[1].trim();
      const content = match[2].trim();
      if (!speakerOrder.includes(speaker)) speakerOrder.push(speaker);
      turns.push({ speaker, text: content });
    } else if (turns.length > 0) {
      turns[turns.length - 1].text += ' ' + line;
    } else {
      turns.push({ speaker: '', text: line });
    }
  }

  return { turns, speakers: speakerOrder };
}

function styleForMode(mode, isDialogue) {
  if (isDialogue) {
    return 'Natural, authentic North American university conversation like an official TOEFL iBT listening recording. Clear diction, relaxed natural rhythm, warm realistic intonation, and subtle conversational pauses.';
  }
  switch (mode) {
    case 'academic-talk':
      return 'Articulate North American university professor giving a short introductory lecture on a college campus, like an official TOEFL iBT listening passage. Engaging, calm, clear, with natural pauses between key ideas.';
    case 'announcement':
      return 'Clear, polite North American university staff member delivering a campus announcement. Natural conversational pacing, crisp pronunciation, warm professional tone like an official TOEFL iBT recording.';
    case 'choose-response':
      return 'Authentic North American college student speaking casually and clearly in a real everyday campus exchange. Natural stress, rhythm, and realistic intonation—never robotic.';
    case 'speaking':
      return 'Friendly, clear North American interviewer or campus supervisor speaking at a natural, measured pace like an official TOEFL iBT speaking prompt.';
    default:
      return 'Clear, natural North American English speaker at a comfortable TOEFL iBT listening pace with authentic rhythm and intonation.';
  }
}

function rememberCache(key, wavBuffer) {
  if (memCache.size >= MAX_MEM_CACHE) {
    const oldestKey = memCache.keys().next().value;
    memCache.delete(oldestKey);
  }
  memCache.set(key, wavBuffer);

  try {
    fs.mkdirSync(TTS_CACHE_DIR, { recursive: true });
    fs.writeFile(path.join(TTS_CACHE_DIR, `${key}.wav`), wavBuffer, () => {});
  } catch (e) {
    /* ignore cache write failure on read-only fs */
  }
}

function readCache(key) {
  if (memCache.has(key)) return memCache.get(key);
  const filePath = path.join(TTS_CACHE_DIR, `${key}.wav`);
  try {
    if (fs.existsSync(filePath)) {
      const buf = fs.readFileSync(filePath);
      if (buf.length > 44) {
        memCache.set(key, buf);
        return buf;
      }
    }
  } catch (e) {
    /* ignore cache read failure */
  }
  return null;
}

async function generateNativeTTS(text, mode) {
  const ai = await getAudioAi();
  if (!ai) {
    const err = new Error('GEMINI_API_KEY belum dikonfigurasi di server.');
    err.statusCode = 503;
    throw err;
  }

  const { turns, speakers } = parseDialogue(text);
  const isDialogue = speakers.length >= 2;

  if (isDialogue) {
    // Limit speaker config cleanly to distinct voices
    const speakerConfigs = [];
    const usedFemale = new Set();
    const usedMale = new Set();
    const speakerMap = new Map();

    // Gemini multi-speaker TTS works best with 2 distinct voices mapped cleanly
    const primarySpeakers = speakers.slice(0, 2);
    primarySpeakers.forEach((sp, i) => {
      const gender = detectGender(sp, i);
      let voice;
      if (gender === 'female') {
        voice = FEMALE_VOICES.find((v) => !usedFemale.has(v)) || FEMALE_VOICES[0];
        usedFemale.add(voice);
      } else {
        voice = MALE_VOICES.find((v) => !usedMale.has(v)) || MALE_VOICES[0];
        usedMale.add(voice);
      }
      speakerMap.set(sp, sp);
      speakerConfigs.push({ speaker: sp, voice });
    });

    // If a transcript ever had >2 speakers, map extra labels onto the 2 primary slots
    speakers.slice(2).forEach((sp, idx) => {
      speakerMap.set(sp, primarySpeakers[idx % primarySpeakers.length]);
    });

    const style = styleForMode(mode, true);
    const inputBlocks = turns
      .filter((t) => t.text.trim())
      .map((t) => {
        const mapped = speakerMap.get(t.speaker) || primarySpeakers[0];
        return {
          type: 'text',
          text: `${mapped}: ${t.text}`,
          annotations: [
            {
              type: 'speech_metadata',
              speaker: mapped,
              style,
            },
          ],
        };
      });

    const interaction = await ai.interactions.create({
      model: 'gemini-3.8-flash-tts',
      input: inputBlocks,
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: {
          speakers: speakerConfigs,
        },
      },
      store: false,
    });

    const b64 = interaction?.output_audio?.data;
    if (!b64) {
      throw new Error('Model TTS tidak mengembalikan data audio.');
    }
    return { buffer: Buffer.from(b64, 'base64'), model: 'gemini-3.8-flash-tts' };
  }

  // Single-speaker natural native voice
  const allVoices = ['Kore', 'Charon', 'Zephyr', 'Puck', 'Fenrir'];
  let voice;
  if (mode === 'academic-talk') {
    voice = stableIndex(text, 2) === 0 ? 'Charon' : 'Kore';
  } else if (mode === 'announcement') {
    voice = stableIndex(text, 2) === 0 ? 'Zephyr' : 'Fenrir';
  } else {
    voice = allVoices[stableIndex(text, allVoices.length)];
  }

  const cleanText = turns.map((t) => t.text).join(' ');
  const interaction = await ai.interactions.create({
    model: 'gemini-3.8-flash-lite-tts',
    input: [
      {
        type: 'text',
        text: cleanText,
        annotations: [
          {
            type: 'speech_metadata',
            style: styleForMode(mode, false),
          },
        ],
      },
    ],
    response_format: { type: 'audio' },
    generation_config: {
      speech_config: [
        {
          language: 'en-US',
          voice,
        },
      ],
    },
    store: false,
  });

  const b64 = interaction?.output_audio?.data;
  if (!b64) {
    throw new Error('Model TTS tidak mengembalikan data audio.');
  }
  return { buffer: Buffer.from(b64, 'base64'), model: 'gemini-3.8-flash-lite-tts' };
}

app.use(express.json({ limit: '64kb' }));

app.get('/api/tts/status', (req, res) => {
  res.json({ available: Boolean(process.env.GEMINI_API_KEY) });
});

app.post('/api/tts', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(200).json({
        available: false,
        fallback: 'browser-tts',
        error: 'GEMINI_API_KEY belum dikonfigurasi di Settings > Secrets.',
      });
    }

    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    const allowedModes = new Set(['conversation', 'announcement', 'academic-talk', 'choose-response', 'speaking', 'auto']);
    const rawMode = typeof req.body?.mode === 'string' ? req.body.mode : 'auto';
    const mode = allowedModes.has(rawMode) ? rawMode : 'auto';

    if (!rawText) {
      return res.status(400).json({ error: 'Teks audio kosong.' });
    }
    if (rawText.length > 6000) {
      return res.status(413).json({ error: 'Teks audio terlalu panjang.' });
    }

    const cacheKey = crypto
      .createHash('sha256')
      .update(`v1|${mode}|${rawText}`)
      .digest('hex');

    const cached = readCache(cacheKey);
    if (cached) {
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('X-TTS-Engine', 'gemini-native-cache');
      return res.send(cached);
    }

    let result;
    try {
      result = await generateNativeTTS(rawText, mode);
    } catch (firstErr) {
      const status = firstErr?.status || firstErr?.statusCode || 0;
      if (status >= 500 || status === 0) {
        await new Promise((r) => setTimeout(r, 450));
        result = await generateNativeTTS(rawText, mode);
      } else {
        throw firstErr;
      }
    }

    rememberCache(cacheKey, result.buffer);
    res.setHeader('Content-Type', 'audio/wav');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('X-TTS-Engine', result.model);
    return res.send(result.buffer);
  } catch (err) {
    const status = Number(err?.status || err?.statusCode) || 500;
    const message = err?.message || 'Gagal menghasilkan audio native.';
    console.error('[TTS Error]', status, message);
    return res.status(status >= 400 && status < 600 ? status : 500).json({ error: message });
  }
});

// Serve only the static frontend directories
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use('/audio', express.static(path.join(__dirname, 'audio')));
app.use('/css', express.static(path.join(__dirname, 'css')));
app.use('/data', express.static(path.join(__dirname, 'data')));
app.use('/js', express.static(path.join(__dirname, 'js')));

app.get(['/', '/index.html'], (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.use((req, res, next) => {
  if (req.method === 'GET' && !path.extname(req.path)) {
    return res.sendFile(path.join(__dirname, 'index.html'));
  }
  next();
});

app.listen(PORT, HOST, () => {
  console.log(`TOEFL Bareng listening on http://${HOST}:${PORT}`);
});
