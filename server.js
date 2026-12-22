const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

// Serve only the static frontend directories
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
