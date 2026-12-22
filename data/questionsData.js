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

    {
      id: "r-004",
      tipe: "complete-words",
      judul: "Sleep and Memory",
      penulis: "Claude",
      teks: `Sleep does much more than rest the body. During the night, the br[ain] reviews informa[tion] that w[as] collected dur[ing] the d[ay]. Some memo[ries] become stron[ger], while unimpor[tant] details a[re] allowed t[o] fade. For this reason, students who sleep well after studying often remember more than those who stay awake all night. A short nap can also help, although it cannot fully replace a regular night of rest.`
    },
    {
      id: "r-005",
      tipe: "complete-words",
      judul: "Life Near Volcanoes",
      penulis: "Claude",
      teks: `Volcanoes can be extremely dangerous, yet millions of people live close to them. One rea[son] is th[at] volcanic s[oil] is of[ten] very fer[tile]. As a[sh] breaks do[wn], it rele[ases] minerals th[at] help cro[ps] grow. Farmers in such areas may harvest more than once a year. Governments therefore try to protect these communities by monitoring the mountains and planning safe routes for evacuation.`
    },
    {
      id: "r-006",
      tipe: "daily-life",
      judul: "Notice: Library Hours During Exams",
      penulis: "Claude",
      bacaan: `NOTICE FROM THE UNIVERSITY LIBRARY
From May 5 to May 16, the library will stay open until 2 a.m. to support students during final exams. After 10 p.m., only the main entrance will be open, and you must show your student ID to enter. Group study rooms can be reserved online for up to two hours per day. The café will close at its usual time of 8 p.m., but vending machines on the ground floor will remain available.`,
      soal: [
        {
          pertanyaan: "What must students do to enter the library after 10 p.m.?",
          pilihan: ["Reserve a study room", "Show their student ID", "Use the side entrance", "Pay a small fee"],
          jawaban: "B",
          pembahasan: "Setelah pukul 10 malam, mahasiswa harus menunjukkan kartu mahasiswa."
        },
        {
          pertanyaan: "What can be inferred about the café?",
          pilihan: ["It will be closed during exams", "It will move to the ground floor", "Its hours will not be extended", "It will stay open until 2 a.m."],
          jawaban: "C",
          pembahasan: "Kafe tutup pada jam biasanya, pukul 8 malam, jadi jamnya tidak diperpanjang."
        }
      ]
    },
    {
      id: "r-007",
      tipe: "academic-passage",
      judul: "When Corals Lose Their Color",
      penulis: "Claude",
      bacaan: `Reef-building corals depend on a partnership with tiny algae that live inside their tissues. The algae capture sunlight and pass much of the food they make to the coral. In return, the coral offers them shelter and nutrients. The algae also give many corals their brown, green, and golden colors.

When the surrounding water stays unusually warm, this partnership breaks down. The coral expels its algae, and its white limestone skeleton becomes visible through the clear tissue. The process is called bleaching. A bleached coral is not yet dead, but it has lost its main source of food and is more vulnerable to disease.

If temperatures return to normal quickly enough, the coral can regain algae and recover. Recovery is far less likely when heat waves last for many weeks or return before the reef has had time to heal. For this reason, scientists pay close attention not only to how hot the ocean becomes but also to how often it happens.`,
      soal: [
        {
          pertanyaan: "What is the passage mainly about?",
          pilihan: ["How algae are harvested from reefs", "Why coral skeletons are made of limestone", "How warm water damages the partnership between corals and algae", "Which fish live on healthy reefs"],
          jawaban: "C",
          pembahasan: "Bacaan membahas pemutihan karang akibat rusaknya kerja sama karang dan alga."
        },
        {
          pertanyaan: "What do the algae provide to the coral?",
          pilihan: ["Food", "Shelter", "A skeleton", "Cooler water"],
          jawaban: "A",
          pembahasan: "Alga memberikan sebagian besar makanan hasil fotosintesisnya kepada karang."
        },
        {
          pertanyaan: "The word \"expels\" in paragraph 2 is closest in meaning to",
          pilihan: ["attracts", "feeds", "copies", "pushes out"],
          jawaban: "D",
          pembahasan: "Expel berarti mengeluarkan atau mengusir."
        },
        {
          pertanyaan: "What is true of a bleached coral?",
          pilihan: ["It has already died", "It is still alive but weakened", "It grows faster than before", "It produces its own color again at once"],
          jawaban: "B",
          pembahasan: "Karang yang memutih belum mati, tetapi kehilangan sumber makanan utama dan rentan penyakit."
        },
        {
          pertanyaan: "Why do scientists care about how often heat waves occur?",
          pilihan: ["Frequent heat waves leave reefs too little time to recover", "Algae only grow after heat waves", "Heat waves make water less clear", "Corals prefer long warm periods"],
          jawaban: "A",
          pembahasan: "Gelombang panas yang berulang sebelum karang pulih memperkecil peluang pemulihan."
        }
      ]
    },
    {
      id: "r-008",
      tipe: "academic-passage",
      judul: "The Spacing Effect",
      penulis: "Claude",
      bacaan: `Many students prepare for a test by studying intensively the night before. This strategy, often called cramming, can produce acceptable results the next day. Much of the material, however, is soon forgotten.

Psychologists have found that the same amount of study time tends to be more effective when it is divided into several sessions separated by gaps. This pattern is known as the spacing effect. One explanation is that after a delay, learners must work to retrieve information that has begun to slip away, and that effort strengthens the memory. Reviewing something immediately, by contrast, feels easy and may give a false sense of mastery.

Spacing does not require complicated planning. A student might review new vocabulary the next day, again a few days later, and once more the following week. The best interval depends partly on how long the information needs to be remembered. In general, the further away the final test is, the longer the useful gaps become.`,
      soal: [
        {
          pertanyaan: "What is the main idea of the passage?",
          pilihan: ["Cramming is the best way to pass tests", "Spreading study sessions over time improves long-term memory", "Vocabulary is harder to learn than other material", "Students should study for more total hours"],
          jawaban: "B",
          pembahasan: "Intinya, belajar yang dijeda membuat ingatan bertahan lebih lama."
        },
        {
          pertanyaan: "What does the passage say about cramming?",
          pilihan: ["It never works", "It takes more time than spacing", "It may work briefly, but much is soon forgotten", "It is recommended by psychologists"],
          jawaban: "C",
          pembahasan: "Cramming bisa memberi hasil esok harinya, tetapi materinya cepat terlupa."
        },
        {
          pertanyaan: "The word \"retrieve\" in paragraph 2 is closest in meaning to",
          pilihan: ["recall", "ignore", "replace", "record"],
          jawaban: "A",
          pembahasan: "Retrieve di sini berarti memanggil kembali dari ingatan."
        },
        {
          pertanyaan: "Why does the author mention that immediate review \"feels easy\"?",
          pilihan: ["To recommend it to busy students", "To show that it saves time", "To describe how tests are designed", "To explain why it can mislead learners about what they know"],
          jawaban: "D",
          pembahasan: "Rasa mudah itu bisa membuat pelajar merasa sudah menguasai padahal belum."
        },
        {
          pertanyaan: "A student has a final exam in several months. What does the passage suggest?",
          pilihan: ["Study only the night before", "Use longer gaps between reviews", "Review every item every hour", "Stop reviewing after one week"],
          jawaban: "B",
          pembahasan: "Makin jauh ujiannya, makin panjang jeda yang berguna."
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

    {
      id: "l-005",
      tipe: "choose-response",
      judul: "More Campus Exchanges",
      penulis: "Claude",
      soal: [
        {
          ucapan: "Why don't we grab some lunch after class?",
          pilihan: ["The class was about lunch.", "I'd love to, but I have a meeting at noon.", "I grabbed the wrong bag.", "It's after the library."],
          jawaban: "B",
          pembahasan: "Ajakan makan siang; respons wajar adalah menerima atau menolak dengan alasan."
        },
        {
          ucapan: "Do you know when the registration deadline is?",
          pilihan: ["I think it's this Friday.", "I registered my bicycle.", "The line was very long.", "No, I don't know him."],
          jawaban: "A",
          pembahasan: "Pertanyaan \"when\" dijawab dengan waktu."
        },
        {
          ucapan: "I can't get the printer on the second floor to work.",
          pilihan: ["I work on the second floor.", "The print is too small to read.", "Have you tried the one near the front desk?", "Yes, it's a great job."],
          jawaban: "C",
          pembahasan: "Keluhan tentang printer; menawarkan alternatif."
        },
        {
          ucapan: "You've finished the reading already, haven't you?",
          pilihan: ["I'm reading the map.", "The book is red.", "She finished first in the race.", "Actually, I'm only halfway through."],
          jawaban: "D",
          pembahasan: "Jawaban meluruskan dugaan: baru setengah jalan."
        },
        {
          ucapan: "How did your presentation go?",
          pilihan: ["It goes to the city center.", "Better than I expected, thanks.", "I'll go tomorrow.", "The present was lovely."],
          jawaban: "B",
          pembahasan: "\"How did it go\" menanyakan bagaimana hasilnya."
        }
      ]
    },
    {
      id: "l-006",
      tipe: "conversation",
      judul: "Switching a Lab Section",
      penulis: "Claude",
      transkrip: `Man: Excuse me, I need to change my biology lab section. Mine is on Tuesday afternoons, but I just got a tutoring job at that time.
Woman: Let me check. The Thursday morning section is full, but there's one seat left on Friday at ten.
Man: Friday at ten works. Do I need my professor's signature?
Woman: Not this week. You can switch online yourself, but do it today, before someone else takes the seat.`,
      soal: [
        {
          pertanyaan: "Why does the man want to change his lab section?",
          pilihan: ["He failed the course", "He got a job at the same time", "He dislikes the professor", "The lab was canceled"],
          jawaban: "B",
          pembahasan: "Ia mendapat pekerjaan tutor pada jam lab hari Selasa."
        },
        {
          pertanyaan: "What does the woman advise the man to do?",
          pilihan: ["Get a signature first", "Wait until next week", "Attend the Thursday section", "Switch online today"],
          jawaban: "D",
          pembahasan: "Ia disarankan pindah secara online hari ini sebelum kursinya diambil orang."
        }
      ]
    },
    {
      id: "l-007",
      tipe: "announcement",
      judul: "Campus Shuttle Change",
      penulis: "Claude",
      transkrip: `Attention, riders. Starting this Monday, the campus shuttle will no longer stop in front of the science building because of road work. Please use the temporary stop beside the parking garage instead. Buses will run every fifteen minutes rather than every ten, so give yourself a little extra time. We expect the regular route to return at the end of the month.`,
      soal: [
        {
          pertanyaan: "Why is the shuttle stop changing?",
          pilihan: ["Road work", "A shortage of drivers", "A new building opening", "Low ridership"],
          jawaban: "A",
          pembahasan: "Halte dipindahkan karena ada pekerjaan jalan."
        },
        {
          pertanyaan: "What are riders advised to do?",
          pilihan: ["Walk to the science building", "Buy a new pass", "Allow extra time", "Park in the garage"],
          jawaban: "C",
          pembahasan: "Bus datang lebih jarang, jadi penumpang diminta menyediakan waktu tambahan."
        }
      ]
    },
    {
      id: "l-008",
      tipe: "academic-talk",
      judul: "The Dance of the Honeybee",
      penulis: "Claude",
      transkrip: `Today we'll look at how honeybees share directions. When a worker finds a good patch of flowers, she returns to the hive and performs what's called a waggle dance. She moves in a straight line while shaking her body, circles back, and repeats it. The angle of that straight line, measured from vertical on the comb, matches the angle between the flowers and the sun. And the longer the waggle lasts, the farther away the food is. What impresses me is that the dancer adjusts the angle as the sun moves across the sky.`,
      soal: [
        {
          pertanyaan: "What is the talk mainly about?",
          pilihan: ["How bees build a comb", "How bees tell others where food is", "Why flowers depend on the sun", "How queen bees are chosen"],
          jawaban: "B",
          pembahasan: "Pembicara menjelaskan cara lebah menyampaikan lokasi makanan."
        },
        {
          pertanyaan: "What does the angle of the straight run indicate?",
          pilihan: ["The direction of the food relative to the sun", "The amount of nectar", "The height of the flowers", "The age of the dancer"],
          jawaban: "A",
          pembahasan: "Sudut gerakan sesuai dengan sudut antara bunga dan matahari."
        },
        {
          pertanyaan: "What does a longer waggle mean?",
          pilihan: ["The food is sweeter", "More bees are needed", "The hive is in danger", "The food is farther away"],
          jawaban: "D",
          pembahasan: "Makin lama goyangannya, makin jauh makanannya."
        },
        {
          pertanyaan: "What impresses the speaker?",
          pilihan: ["Bees can fly at night", "The dance is silent", "The dancer corrects for the sun's movement", "Every bee finds the same flower"],
          jawaban: "C",
          pembahasan: "Penari menyesuaikan sudut seiring pergerakan matahari."
        }
      ]
    },
    {
      id: "l-009",
      tipe: "academic-talk",
      judul: "Why Ice Floats",
      penulis: "Claude",
      transkrip: `Let's talk about something you see every day but may not think about. Ice floats. For most substances, the solid form is denser than the liquid, so it sinks. Water is unusual. When it freezes, its molecules lock into an open, six-sided arrangement that holds them farther apart than in the liquid. The same mass takes up more space, so ice is less dense. This matters a great deal for living things. A frozen layer on top of a lake slows heat loss from the water below, which helps fish survive the winter.`,
      soal: [
        {
          pertanyaan: "What is the main purpose of the talk?",
          pilihan: ["To explain why ice floats and why that matters", "To compare kinds of fish", "To describe how lakes are formed", "To show how to freeze water quickly"],
          jawaban: "A",
          pembahasan: "Pembicara menjelaskan penyebab es mengapung dan dampaknya bagi makhluk hidup."
        },
        {
          pertanyaan: "How do most substances behave when they become solid?",
          pilihan: ["They become less dense", "They float on their liquid", "They become denser and sink", "They keep the same density"],
          jawaban: "C",
          pembahasan: "Umumnya bentuk padat lebih rapat daripada cairnya sehingga tenggelam."
        },
        {
          pertanyaan: "Why is ice less dense than liquid water?",
          pilihan: ["It contains a lot of salt", "Its molecules are held farther apart", "Its molecules lose mass", "It is always full of air bubbles"],
          jawaban: "B",
          pembahasan: "Susunan segi enam yang terbuka membuat jarak antarmolekul lebih besar."
        },
        {
          pertanyaan: "How does a layer of ice help fish?",
          pilihan: ["It provides them with food", "It lets more sunlight in", "It adds oxygen to the water", "It slows the loss of heat from the water below"],
          jawaban: "D",
          pembahasan: "Lapisan es memperlambat hilangnya panas dari air di bawahnya."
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

    {
      id: "w-004",
      tipe: "build-sentence",
      judul: "Around the Library",
      penulis: "Claude",
      kalimat: [
        {
          awal: "I can't find the book for our history assignment.",
          jawaban: "Have you / checked / the reserve shelf / near the front desk?"
        },
        {
          awal: "The study rooms are always full.",
          jawaban: "You should / book one / online / a day in advance."
        },
        {
          awal: "Why did you leave the library so early?",
          jawaban: "Because / my laptop battery / was / almost empty."
        },
        {
          awal: "This article isn't available on the shelf.",
          jawaban: "Did you know / that / you can / request it online?"
        },
        {
          awal: "I returned my books a week late.",
          jawaban: "How much / did / you / have to pay?"
        }
      ]
    },
    {
      id: "w-005",
      tipe: "build-sentence",
      judul: "Making Weekend Plans",
      penulis: "Claude",
      kalimat: [
        {
          awal: "We're going hiking on Saturday.",
          jawaban: "Do you mind / if / I / come with you?"
        },
        {
          awal: "Did you enjoy the art exhibition?",
          jawaban: "I did, / but / it was / more crowded / than I expected."
        },
        {
          awal: "I might not be able to join dinner tonight.",
          jawaban: "Let me / know / if / your plans / change."
        },
        {
          awal: "The weather looks bad for the picnic.",
          jawaban: "We could / move it / to my apartment / instead."
        },
        {
          awal: "Sara is organizing the trip.",
          jawaban: "Do you know / when / she needs / our answer?"
        }
      ]
    },
    {
      id: "w-006",
      tipe: "email",
      judul: "Missing a Class",
      penulis: "Claude",
      situasi: "You will miss your economics class next Tuesday because you have a medical appointment that cannot be moved. A short quiz is scheduled for that day.",
      kepada: "Professor Grant",
      subjek: "Absence on Tuesday",
      poin: ["Explain why you will be absent.", "Ask whether you can take the quiz at another time.", "Say how you will catch up on the lesson."],
      waktuMenit: 7
    },
    {
      id: "w-007",
      tipe: "email",
      judul: "An Order That Arrived Damaged",
      penulis: "Claude",
      situasi: "You ordered a desk lamp from an online store. It arrived yesterday with a cracked base, and you need it for studying.",
      kepada: "Customer Service",
      subjek: "Damaged desk lamp",
      poin: ["Say what you ordered and when it arrived.", "Describe the damage.", "Say what you would like the store to do."],
      waktuMenit: 7
    },
    {
      id: "w-008",
      tipe: "discussion",
      judul: "Should Attendance Be Required?",
      penulis: "Claude",
      pertanyaanDosen: `Some universities require students to attend classes, while others let students decide. Should attendance be required in university courses? Why or why not?`,
      diskusi: [
        {
          nama: "Maya",
          pendapat: "I think it should be required. Students learn a lot from class discussions, and some would stay home if nothing pushed them to come."
        },
        {
          nama: "Daniel",
          pendapat: "I don't agree. University students are adults. Those who work or learn well on their own should be judged by their results."
        }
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

    {
      id: "s-003",
      tipe: "listen-repeat",
      judul: "Orientation at the Gym",
      penulis: "Claude",
      situasi: "You are training to work at the campus gym. Listen to your manager and repeat each sentence exactly.",
      kalimat: ["Welcome to the campus gym.", "Lockers are next to the entrance.", "Please bring a towel to every class.", "The swimming pool closes at nine in the evening.", "Return all equipment to the racks after you finish.", "If a machine is not working, tell a staff member right away.", "New members are required to attend a short safety session before using the weight room."]
    },
    {
      id: "s-004",
      tipe: "listen-repeat",
      judul: "Working at a Campus Cafe",
      penulis: "Claude",
      situasi: "You are learning to serve customers at a campus cafe. Listen to your coworker and repeat each sentence exactly.",
      kalimat: ["Good morning, how are you?", "What can I get for you?", "Would you like that hot or iced?", "The sandwiches are in the case on your right.", "We offer a small discount if you bring your own cup.", "Your order will be ready at the counter in a few minutes.", "Please keep your receipt in case there is a problem with your order."]
    },
    {
      id: "s-005",
      tipe: "listen-repeat",
      judul: "A Visit to the Science Museum",
      penulis: "Claude",
      situasi: "You are preparing to lead visitors through a science museum. Listen to the guide and repeat each sentence exactly.",
      kalimat: ["The tour starts here.", "Please stay with your group.", "You may take photos without a flash.", "The planetarium show begins at half past two.", "Food and drinks are not allowed inside the exhibit halls.", "Children under ten should be accompanied by an adult at all times.", "Before we go upstairs, let me point out the model of the first steam engine."]
    },
    {
      id: "s-006",
      tipe: "interview",
      judul: "Using Technology",
      penulis: "Claude",
      situasi: "You have agreed to take part in a study about technology in daily life. A researcher will ask you a few questions.",
      pertanyaan: ["Thanks for joining. Which device do you use most often?", "Can you tell me about a time technology helped you solve a problem?", "Some people say smartphones make it harder to concentrate. Do you agree? Why or why not?", "Do you think schools should limit phone use during class? Why?"],
      bicara: 45
    },
    {
      id: "s-007",
      tipe: "interview",
      judul: "Life in Your City",
      penulis: "Claude",
      situasi: "You are speaking with a researcher who is studying city life. The researcher will ask you a few questions.",
      pertanyaan: ["Thank you for your time. How do you usually get around your city?", "Can you describe a place in your city that you enjoy visiting?", "Some people prefer living in a big city to living in a small town. Which do you prefer, and why?", "Should city governments spend more money on parks? Why or why not?"],
      bicara: 45
    },

    // TAMBAHKAN SOAL BARU DI SINI (SPEAKING)
  ]
};
