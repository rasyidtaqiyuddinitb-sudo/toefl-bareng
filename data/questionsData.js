/* =====================================================================
   BANK SOAL TOEFL iBT 2026 — semua soal ada di file ini.

   CARA MENAMBAH SOAL (tidak perlu bisa koding):
   1. Cari komentar  // TAMBAHKAN SOAL BARU DI SINI  pada section-nya.
   2. Salin satu soal dengan "tipe" yang sama, dari {  sampai  },
   3. Tempel tepat di atas komentar tersebut, lalu ganti isinya.
   4. Beri "id" yang belum dipakai.

   ATURAN: tiap soal diakhiri  },  dan teks panjang diapit backtick `...`
   Cara termudah: pakai menu "Tambah Soal" di web.
   ===================================================================== */

window.TOEFL = window.TOEFL || {};

window.TOEFL.data = {
  /* ============================ READING ============================ */
  reading: [
    {
      id: "r-001",
      tipe: "complete-words",
      judul: "How Birds Find Their Way",
      penulis: "Template",
      teks: `Many birds travel thousands of kilometers each year between their breeding and wintering grounds. Scientists ha[ve] long wond[ered] how th[ey] find th[eir] way. Stu[dies] show th[at] some spe[cies] use t[he] position o[f] the s[un], while others rely on the stars. Many can also sense the Earth's magnetic field, which works even when the sky is cloudy. Young birds may inherit a rough direction from their parents and then improve their routes through experience.`
    },
    {
      id: "r-002",
      tipe: "daily-life",
      judul: "Email: Room Change",
      penulis: "Template",
      bacaan: `From: Student Services
Subject: Room change for Thursday's workshop
The resume workshop on Thursday has moved from Room 204 to the Career Center on the first floor because more students registered than expected. The start time is still 3 p.m. Please bring a printed copy of your current resume. If you can no longer attend, cancel your registration by Wednesday so that someone on the waiting list can take your place.`,
      soal: [
        {
          pertanyaan: "Why was the workshop moved?",
          pilihan: ["The original room is being repaired", "More students signed up than expected", "The start time was changed", "The instructor requested it"],
          jawaban: "B",
          pembahasan: "Email menyebut pendaftar lebih banyak dari perkiraan."
        },
        {
          pertanyaan: "What should a student who cannot attend do?",
          pilihan: ["Cancel by Wednesday", "Send a resume by email", "Go to Room 204", "Join the waiting list"],
          jawaban: "A",
          pembahasan: "Pembatalan paling lambat Rabu agar orang di daftar tunggu bisa masuk."
        }
      ]
    },
    {
      id: "r-003",
      tipe: "academic-passage",
      judul: "How Urban Trees Cool a City",
      penulis: "Template",
      bacaan: `Cities are often several degrees warmer than the surrounding countryside, a pattern known as the urban heat island effect. Dark surfaces such as asphalt absorb sunlight during the day and release the stored heat at night. As a result, the difference between urban and rural temperatures is frequently greatest after sunset.

Trees counteract this effect in two ways. The first is shade: a mature canopy intercepts much of the incoming sunlight before it reaches pavement. The second is transpiration, the process by which water drawn up through the roots evaporates from tiny pores in the leaves. Evaporation consumes energy that would otherwise raise the temperature of the air.

The benefits, however, are not automatic. Transpiration slows sharply when soil is dry, so a tree in a small, compacted pit may provide shade but little evaporative cooling. Researchers therefore argue that planting programs should be judged not by the number of saplings planted but by the number that survive long enough to develop a broad canopy.`,
      soal: [
        {
          pertanyaan: "What is the passage mainly about?",
          pilihan: ["How trees can reduce city heat, and the limits of this", "Why rural areas are becoming warmer", "How asphalt is manufactured", "Which tree species grow fastest"],
          jawaban: "A",
          pembahasan: "Bacaan menjelaskan cara pohon mendinginkan kota dan syarat agar berhasil."
        },
        {
          pertanyaan: "Why is the urban-rural temperature difference often greatest after sunset?",
          pilihan: ["Rural areas get more sunlight", "City surfaces release stored heat", "Trees stop giving shade", "Winds are weaker at night"],
          jawaban: "B",
          pembahasan: "Permukaan gelap melepaskan panas yang disimpan pada siang hari."
        },
        {
          pertanyaan: "The word \"intercepts\" in paragraph 2 is closest in meaning to",
          pilihan: ["reflects", "produces", "blocks", "measures"],
          jawaban: "C",
          pembahasan: "Kanopi menghalangi (blocks) sinar matahari sebelum mencapai jalan."
        },
        {
          pertanyaan: "What can be inferred about a tree in dry, compacted soil?",
          pilihan: ["It cannot provide shade", "It absorbs more heat than asphalt", "It transpires mainly at night", "It cools less than a well-watered tree"],
          jawaban: "D",
          pembahasan: "Tanah kering memperlambat transpirasi, sehingga pendinginannya berkurang."
        },
        {
          pertanyaan: "Why does the author mention \"the number of saplings planted\"?",
          pilihan: ["To praise recent programs", "To show saplings cool better", "To contrast it with a better measure of success", "To explain how transpiration is measured"],
          jawaban: "C",
          pembahasan: "Ukuran yang lebih tepat adalah jumlah pohon yang bertahan sampai berkanopi lebar."
        }
      ]
    },

    // TAMBAHKAN SOAL BARU DI SINI (READING)
  ],

  /* =========================== LISTENING =========================== */
  listening: [
    {
      id: "l-001",
      tipe: "choose-response",
      judul: "Everyday Campus Exchanges",
      penulis: "Template",
      soal: [
        {
          ucapan: "Haven't you handed in your lab report yet?",
          pilihan: ["The lab is on the third floor.", "I'm going to submit it this afternoon.", "Yes, it was a very long report card.", "No, I haven't met him."],
          jawaban: "B",
          pembahasan: "Pertanyaan tentang laporan yang belum dikumpulkan; jawabannya rencana mengumpulkan."
        },
        {
          ucapan: "Would you mind if I borrowed your notes from Monday?",
          pilihan: ["Not at all. I'll send you a photo.", "Monday is usually busy.", "I borrowed it from the library.", "Yes, I mind the gap."],
          jawaban: "A",
          pembahasan: "\"Not at all\" berarti tidak keberatan."
        },
        {
          ucapan: "The bookstore was completely sold out of the chemistry textbook.",
          pilihan: ["I sold my bicycle too.", "Chemistry class starts at nine.", "You could check whether the library has a copy.", "The bookstore opens early."],
          jawaban: "C",
          pembahasan: "Respons yang wajar adalah menawarkan solusi."
        }
      ]
    },
    {
      id: "l-002",
      tipe: "conversation",
      judul: "Weekend Plans and a Group Project",
      penulis: "Template",
      transkrip: `Woman: Are you free on Saturday to work on our presentation?
Man: I have a shift at the café until two, but I'm free after that.
Woman: Great. Let's meet at the library at three. I'll book a study room.
Man: Perfect. I'll bring the survey results so we can make the charts.`,
      soal: [
        {
          pertanyaan: "Why can't the man meet on Saturday morning?",
          pilihan: ["He has class", "He is working", "The library is closed", "He is traveling"],
          jawaban: "B",
          pembahasan: "Ia punya shift di kafe sampai pukul dua."
        },
        {
          pertanyaan: "What will the man bring?",
          pilihan: ["A laptop charger", "Coffee", "Survey results", "A textbook"],
          jawaban: "C",
          pembahasan: "Ia akan membawa hasil survei untuk dibuat grafik."
        }
      ]
    },
    {
      id: "l-003",
      tipe: "announcement",
      judul: "Gym Maintenance",
      penulis: "Template",
      transkrip: `Attention, students. The main gym will be closed next Monday and Tuesday while the floor is repaired. During this time, fitness classes will be held in the student center ballroom. The swimming pool will stay open as usual. Please check the recreation website for the updated class schedule.`,
      soal: [
        {
          pertanyaan: "Where will fitness classes take place?",
          pilihan: ["In the main gym", "Beside the pool", "In the student center ballroom", "Online"],
          jawaban: "C",
          pembahasan: "Kelas dipindahkan ke ballroom student center."
        },
        {
          pertanyaan: "What are students asked to do?",
          pilihan: ["Check the website for the schedule", "Register again", "Avoid the pool", "Help repair the floor"],
          jawaban: "A",
          pembahasan: "Mahasiswa diminta mengecek jadwal terbaru di website rekreasi."
        }
      ]
    },
    {
      id: "l-004",
      tipe: "academic-talk",
      judul: "Why Octopuses Change Color",
      penulis: "Template",
      transkrip: `Today let's talk about how an octopus changes color. Its skin contains thousands of tiny sacs of pigment called chromatophores. Each sac is surrounded by muscles. When the muscles contract, the sac stretches and the color becomes visible. When they relax, it shrinks to a small dot. Because nerves control these muscles directly, the change can happen in less than a second. Camouflage is the obvious use, but the patterns may also work as signals to other octopuses. What's puzzling is that most octopuses appear to be color blind.`,
      soal: [
        {
          pertanyaan: "What is the talk mainly about?",
          pilihan: ["What octopuses eat", "How and why octopuses change color", "How hormones affect sea animals", "The evolution of vision"],
          jawaban: "B",
          pembahasan: "Pembicara membahas mekanisme dan fungsi perubahan warna."
        },
        {
          pertanyaan: "What happens when the muscles around a sac contract?",
          pilihan: ["The color becomes visible", "The sac disappears", "The sac shrinks to a dot", "The octopus stops moving"],
          jawaban: "A",
          pembahasan: "Kantong pigmen meregang sehingga warnanya terlihat."
        },
        {
          pertanyaan: "Why can the change happen so quickly?",
          pilihan: ["Hormones move fast", "Light activates the pigment", "The sacs are very large", "Nerves control the muscles directly"],
          jawaban: "D",
          pembahasan: "Otot dikendalikan langsung oleh saraf."
        },
        {
          pertanyaan: "What does the speaker find puzzling?",
          pilihan: ["Octopuses avoid each other", "Most octopuses appear color blind", "The change is slow", "Only some have pigment"],
          jawaban: "B",
          pembahasan: "Gurita tampaknya buta warna, padahal mahir menyamar."
        }
      ]
    },

    // TAMBAHKAN SOAL BARU DI SINI (LISTENING)
  ],

  /* ============================ WRITING ============================ */
  writing: [
    {
      id: "w-001",
      tipe: "build-sentence",
      judul: "Campus Small Talk",
      penulis: "Template",
      // "jawaban" = urutan yang benar, potongan dipisah tanda /
      kalimat: [
        { awal: "Did you finish the reading for history class?", jawaban: "No, / I / haven't had / a chance / to start it / yet." },
        { awal: "The concert last night was amazing.", jawaban: "I wish / I / had known / about it / earlier." },
        { awal: "I'm looking for the registrar's office.", jawaban: "Do you know / where / the main building / is?" },
        { awal: "My laptop stopped working this morning.", jawaban: "Have you / asked / the help desk / to look at it?" },
        { awal: "Professor Lee extended the deadline.", jawaban: "That's / the best news / I've heard / all week." }
      ]
    },
    {
      id: "w-002",
      tipe: "email",
      judul: "A Problem With Your Dorm Room",
      penulis: "Template",
      situasi: "You recently moved into a dormitory. You like your room, but the heater has not been working for two days and the nights are cold.",
      kepada: "Mr. Davis, Housing Manager",
      subjek: "Heater in Room 312",
      poin: ["Say something you like about the room.", "Describe the problem and how it affects you.", "Ask when it can be repaired."],
      waktuMenit: 7
    },
    {
      id: "w-003",
      tipe: "discussion",
      judul: "Should Cities Make Public Transport Free?",
      penulis: "Template",
      pertanyaanDosen: "Some cities have made public transportation free for all residents. Do you think this is a good use of public money? Why or why not?",
      diskusi: [
        { nama: "Claire", pendapat: "I think it is worthwhile. Free buses would help low-income residents get to work and school, and fewer cars would mean cleaner air." },
        { nama: "Andrew", pendapat: "I disagree. Without ticket income, the city might have to cut routes. People care more about reliable service than about the price." }
      ],
      waktuMenit: 10,
      minKata: 100
    },

    // TAMBAHKAN SOAL BARU DI SINI (WRITING)
  ],

  /* ============================ SPEAKING =========================== */
  speaking: [
    {
      id: "s-001",
      tipe: "listen-repeat",
      judul: "A Tour of the Library",
      penulis: "Template",
      situasi: "You are learning to guide new students around the library. Listen to your supervisor and repeat each sentence exactly.",
      kalimat: [
        "Welcome to the main library.",
        "The front desk is on your left.",
        "You can borrow laptops for three hours.",
        "Quiet study rooms are located on the second floor.",
        "Please scan your student card before entering the archive.",
        "If you need help finding a source, ask a reference librarian.",
        "Books that are returned after the due date may result in a small fine."
      ]
    },
    {
      id: "s-002",
      tipe: "interview",
      judul: "Study Habits",
      penulis: "Template",
      situasi: "You have agreed to take part in a research study about how students learn. A researcher will ask you a few questions.",
      pertanyaan: [
        "Thanks for joining. Where do you usually study?",
        "Can you describe the last time you studied with other people?",
        "Some people say studying in a group is better than studying alone. Do you agree? Why or why not?",
        "Do you think universities should require students to do group projects? Why?"
      ],
      bicara: 45
    },

    // TAMBAHKAN SOAL BARU DI SINI (SPEAKING)
  ]
};
