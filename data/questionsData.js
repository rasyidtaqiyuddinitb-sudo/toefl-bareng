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
          pilihan: ["More students signed up than expected", "The original room is being repaired", "The start time was changed", "The instructor requested it"],
          jawaban: "A",
          pembahasan: "Email menyebut pendaftar lebih banyak dari perkiraan."
        },
        {
          pertanyaan: "What should a student who cannot attend do?",
          pilihan: ["Go to Room 204", "Send a resume by email", "Cancel by Wednesday", "Join the waiting list"],
          jawaban: "C",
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
          pilihan: ["Why rural areas are becoming warmer", "How trees can reduce city heat, and the limits of this", "How asphalt is manufactured", "Which tree species grow fastest"],
          jawaban: "B",
          pembahasan: "Bacaan menjelaskan cara pohon mendinginkan kota dan syarat agar berhasil."
        },
        {
          pertanyaan: "Why is the urban-rural temperature difference often greatest after sunset?",
          pilihan: ["Rural areas get more sunlight", "Winds are weaker at night", "Trees stop giving shade", "City surfaces release stored heat"],
          jawaban: "D",
          pembahasan: "Permukaan gelap melepaskan panas yang disimpan pada siang hari."
        },
        {
          pertanyaan: "The word \"intercepts\" in paragraph 2 is closest in meaning to",
          pilihan: ["blocks", "produces", "reflects", "measures"],
          jawaban: "A",
          pembahasan: "Kanopi menghalangi (blocks) sinar matahari sebelum mencapai jalan."
        },
        {
          pertanyaan: "What can be inferred about a tree in dry, compacted soil?",
          pilihan: ["It cannot provide shade", "It absorbs more heat than asphalt", "It cools less than a well-watered tree", "It transpires mainly at night"],
          jawaban: "C",
          pembahasan: "Tanah kering memperlambat transpirasi, sehingga pendinginannya berkurang."
        },
        {
          pertanyaan: "Why does the author mention \"the number of saplings planted\"?",
          pilihan: ["To praise recent programs", "To contrast it with a better measure of success", "To show saplings cool better", "To explain how transpiration is measured"],
          jawaban: "B",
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
          pilihan: ["Reserve a study room", "Pay a small fee", "Use the side entrance", "Show their student ID"],
          jawaban: "D",
          pembahasan: "Setelah pukul 10 malam, mahasiswa harus menunjukkan kartu mahasiswa."
        },
        {
          pertanyaan: "What can be inferred about the café?",
          pilihan: ["Its hours will not be extended", "It will move to the ground floor", "It will be closed during exams", "It will stay open until 2 a.m."],
          jawaban: "A",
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
          pilihan: ["Shelter", "Food", "A skeleton", "Cooler water"],
          jawaban: "B",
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
          pilihan: ["It is still alive but weakened", "It has already died", "It grows faster than before", "It produces its own color again at once"],
          jawaban: "A",
          pembahasan: "Karang yang memutih belum mati, tetapi kehilangan sumber makanan utama dan rentan penyakit."
        },
        {
          pertanyaan: "Why do scientists care about how often heat waves occur?",
          pilihan: ["Heat waves make water less clear", "Algae only grow after heat waves", "Frequent heat waves leave reefs too little time to recover", "Corals prefer long warm periods"],
          jawaban: "C",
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
          pilihan: ["It never works", "It takes more time than spacing", "It is recommended by psychologists", "It may work briefly, but much is soon forgotten"],
          jawaban: "D",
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
          pilihan: ["To recommend it to busy students", "To show that it saves time", "To explain why it can mislead learners about what they know", "To describe how tests are designed"],
          jawaban: "C",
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

    {
      id: "r-009",
      tipe: "complete-words",
      judul: "Microplastics in Freshwater Systems",
      penulis: "TOEFL Bareng",
      teks: `Although microplastics were first widely studied in the oceans, researchers have increasingly documented their presence in rivers and lakes. These tiny frag[ments] enter fresh[water] through run[off], wastewater dis[charge], and the grad[ual] breakdown o[f] larger deb[ris]. Once sus[pended] in the water col[umn], they can be ingested b[y] invertebrates and small fish. Over time, both the particles and the chemicals attached to their surfaces may move upward through local food webs.`
    },
    {
      id: "r-010",
      tipe: "complete-words",
      judul: "Why Ancient Pottery Survives",
      penulis: "TOEFL Bareng",
      teks: `Organic artifacts such as textiles and wooden tools rarely survive for thousands of years, yet ceramic vessels are frequently recovered intact. Firing clay at high tempera[tures] triggers chemi[cal] changes th[at] transform so[ft] earth into a hard, dur[able] material. Even wh[en] a jar shat[ters], the individ[ual] pieces res[ist] decay in mo[st] soils. Archaeologists therefore rely heavily on pottery fragments to estimate the age of settlements and trace trade networks between distant regions.`
    },
    {
      id: "r-011",
      tipe: "complete-words",
      judul: "Dynamic Pricing in Public Transit",
      penulis: "TOEFL Bareng",
      teks: `Several metropolitan transit agencies have experimented with variable fares to ease congestion during peak commuting hours. Under such sys[tems], passengers pay slightly more dur[ing] the bus[iest] morning and eve[ning] periods and rece[ive] a dis[count] when traveling off-peak. Propo[nents] argue that ev[en] a modest shift in rider[ship] reduces crowding and lowers operating costs. Critics, how[ever], caution that lower-income workers with rigid schedules may have little choice but to pay the higher rates.`
    },
    {
      id: "r-012",
      tipe: "daily-life",
      judul: "Memo: Updated Lab Safety Protocol",
      penulis: "TOEFL Bareng",
      bacaan: `MEMORANDUM
To: All Undergraduate Research Assistants, Department of Chemistry
From: Dr. Elena Navarro, Lab Safety Coordinator
Date: September 14
Subject: Revised chemical storage and after-hours access

Beginning October 1, all flammable solvents must be returned to the ventilated metal cabinets at the end of each workday rather than left inside fume hoods. Recent inspections showed that storing bottles in hoods obstructs airflow and reduces their effectiveness during active experiments.

In addition, students who need to enter the laboratory after 7:00 p.m. or on weekends must now submit a brief scheduling form at least 24 hours in advance. Solo work with hazardous reagents remains strictly prohibited; a second trained team member must be physically present in the same wing. Please confirm that you have reviewed the updated handbook via the department portal before September 28 to prevent temporary suspension of your keycard access.`,
      soal: [
        {
          pertanyaan: "Why must flammable solvents no longer be kept inside fume hoods overnight?",
          pilihan: ["They evaporate more quickly inside the hoods", "The department ran out of shelf space in the lab", "The cabinets are kept at a colder temperature", "They interfere with proper airflow inside the hoods"],
          jawaban: "D",
          pembahasan: "Memo menyatakan botol pelarut di dalam fume hood menghambat aliran udara (obstructs airflow) dan mengurangi efektivitasnya."
        },
        {
          pertanyaan: "What condition applies to working with hazardous reagents on a weekend?",
          pilihan: ["Another trained member must be in the same wing", "Permission must be requested one week in advance", "A faculty supervisor must perform the experiment", "Only keycard holders from Dr. Navarro's group may enter"],
          jawaban: "A",
          pembahasan: "Kerja sendirian dilarang keras; anggota terlatih kedua harus berada secara fisik di sayap gedung yang sama."
        },
        {
          pertanyaan: "What will likely happen to a student who ignores the portal confirmation past September 28?",
          pilihan: ["The student will have to retake the chemistry course", "The student will be reassigned to weekend shifts only", "The student's lab access card may be temporarily deactivated", "The student must purchase a new safety handbook"],
          jawaban: "C",
          pembahasan: "Konfirmasi sebelum 28 September wajib dilakukan untuk mencegah penangguhan sementara akses keycard."
        }
      ]
    },
    {
      id: "r-013",
      tipe: "daily-life",
      judul: "Email: Summer Fieldwork Stipend",
      penulis: "TOEFL Bareng",
      bacaan: `From: Office of Undergraduate Research
To: Selected Fieldwork Fellows
Subject: Travel advances and expense documentation

Congratulations once again on being selected for the Summer Fieldwork Fellowship. While your $1,800 stipend will be deposited directly into your university account by May 20, lodging and regional transit costs beyond that baseline may be reimbursed up to an additional $650.

To qualify for reimbursement, you must submit itemized receipts—not simply credit card statements—within 15 business days of returning from your field site. Alcohol, personal gear, and flight upgrade fees are ineligible. Fellows conducting international research should also meet with the Risk Management Office no later than May 10 to register their emergency contact details and obtain travel insurance confirmation.`,
      soal: [
        {
          pertanyaan: "What is the main purpose of this email?",
          pilihan: ["To invite students to apply for a summer fellowship", "To explain funding disbursement and reimbursement rules", "To cancel international travel due to safety risks", "To announce an increase in the fellowship stipend"],
          jawaban: "B",
          pembahasan: "Email menjelaskan jadwal pencairan stipend dan aturan penggantian biaya tambahan (reimbursement)."
        },
        {
          pertanyaan: "Which of the following would NOT be accepted for reimbursement?",
          pilihan: ["An itemized hotel receipt submitted ten days after returning", "A regional train receipt within the $650 cap", "Bus fare between two research locations", "A credit card summary showing a hostel charge"],
          jawaban: "D",
          pembahasan: "Email menegaskan bukti harus berupa struk rinci (itemized receipts), bukan sekadar mutasi kartu kredit."
        },
        {
          pertanyaan: "What can be inferred about a fellow conducting research domestically?",
          pilihan: ["The fellow may not need the May 10 Risk Management meeting", "The fellow has 30 days to file travel receipts", "The fellow receives a smaller baseline stipend", "The fellow is allowed to claim flight upgrades"],
          jawaban: "A",
          pembahasan: "Pertemuan sebelum 10 Mei secara khusus ditujukan bagi peserta riset internasional."
        }
      ]
    },
    {
      id: "r-014",
      tipe: "academic-passage",
      judul: "The Mystery of the Anchoring Effect",
      penulis: "TOEFL Bareng",
      bacaan: `When people estimate an uncertain quantity—such as the price of a used car or the population of a distant city—their judgments are heavily shaped by any initial number they happen to encounter, even if that number is completely arbitrary. Behavioral economists call this cognitive bias the anchoring effect. Once an anchor is introduced, individuals tend to adjust away from it to reach a final answer, yet these adjustments are almost always insufficient.

In a classic laboratory demonstration, participants watched a numbered wheel spin and stop on either 10 or 65. They were then asked to estimate the percentage of African nations in the United Nations. Although everyone recognized that the wheel was random, those who saw 65 gave substantially higher average estimates than those who saw 10. Later experiments showed that even experienced professionals—including judges and real estate appraisers—are susceptible to anchoring when presented with irrelevant reference figures.

Scholars have proposed two main explanations for why anchoring persists. The first suggests that people start from the anchor and stop adjusting as soon as they reach a value that feels vaguely plausible, rather than searching for the most accurate figure. The second explanation, selective accessibility, argues that encountering an anchor prompts the mind to retrieve facts consistent with that number. For instance, a high initial price for a house leads buyers to focus more readily on its desirable features, thereby reinforcing the impression that the property is valuable.`,
      soal: [
        {
          pertanyaan: "According to paragraph 1, what typically happens after people encounter an anchor?",
          pilihan: ["They ignore it once they recognize it is random", "They adjust their estimate in the opposite direction too far", "They adjust away from it, but usually not far enough", "They immediately ask an expert for a second opinion"],
          jawaban: "C",
          pembahasan: "Paragraf 1 menjelaskan bahwa penyesuaian dari angka jangkar hampir selalu kurang memadai (insufficient)."
        },
        {
          pertanyaan: "Why does the author describe the experiment involving a numbered wheel?",
          pilihan: ["To demonstrate that participants misunderstood world geography", "To illustrate that even clearly random numbers can skew estimates", "To compare the reasoning skills of students and judges", "To show how probability is taught in economics courses"],
          jawaban: "B",
          pembahasan: "Eksperimen roda angka membuktikan bahwa angka acak yang jelas tidak relevan pun tetap memengaruhi estimasi."
        },
        {
          pertanyaan: "The word \"susceptible\" in paragraph 2 is closest in meaning to",
          pilihan: ["resistant", "accustomed", "indifferent", "vulnerable"],
          jawaban: "D",
          pembahasan: "\"Susceptible to\" berarti rentan atau mudah terpengaruh (vulnerable)."
        },
        {
          pertanyaan: "How does the \"selective accessibility\" explanation differ from the first explanation?",
          pilihan: ["It focuses on how an anchor triggers supporting memories", "It assumes people actively reject extreme anchors", "It applies only to real estate pricing rather than legal rulings", "It claims anchoring disappears with professional experience"],
          jawaban: "A",
          pembahasan: "Selective accessibility menyatakan angka jangkar memicu pikiran mengambil fakta yang mendukung angka tersebut."
        },
        {
          pertanyaan: "What can be inferred about a judge who reads a prosecutor's harsh sentencing request before deciding?",
          pilihan: ["The judge's decision will be unaffected due to legal training", "The judge will always impose the exact sentence requested", "The judge may unconsciously lean toward a longer sentence", "The judge is more likely to rely on selective statistics only in civil cases"],
          jawaban: "C",
          pembahasan: "Karena profesional berpengalaman termasuk hakim tetap rentan terhadap anchoring, angka tuntutan tinggi dapat menggeser putusan lebih tinggi."
        }
      ]
    },
    {
      id: "r-015",
      tipe: "academic-passage",
      judul: "Mycorrhizal Networks Beneath Forest Floors",
      penulis: "TOEFL Bareng",
      bacaan: `For decades, ecologists viewed forest trees primarily as competitors locked in a struggle for sunlight, water, and soil minerals. Recent fieldwork, however, has complicated this picture by revealing extensive underground webs of fungi known as mycorrhizal networks. Fungal filaments wrap around tree roots and extend far into surrounding soil, dramatically increasing the surface area available for absorbing phosphorus and nitrogen. In return, the trees supply the fungi with carbon-rich sugars produced through photosynthesis.

Remarkably, a single fungal network can simultaneously connect the roots of multiple trees—sometimes even across different species. Using radioactive carbon tracers, researchers demonstrated that sugars synthesized by tall canopy trees can travel through these fungal conduits to shaded saplings growing below. Nutrients tend to flow along a concentration gradient, moving from trees with abundant resources toward those experiencing temporary deficits.

Still, many biologists caution against portraying forests as intentionally cooperative communities. The fungi themselves are independent organisms whose survival depends on maintaining reliable carbon suppliers. Rather than acting out of altruism, they may simply redistribute nutrients in ways that stabilize their own hosts during droughts or pest outbreaks. Moreover, some parasitic plants exploit these very same networks, siphoning sugars without contributing anything in return.`,
      soal: [
        {
          pertanyaan: "What is the primary purpose of the passage?",
          pilihan: ["To argue that trees never compete for sunlight or water", "To describe underground fungal networks and debate how to interpret them", "To prove that fungi harm the growth of tall canopy trees", "To explain how radioactive tracers were invented for forestry"],
          jawaban: "B",
          pembahasan: "Bacaan menjelaskan jaringan mikoriza beserta pandangan para ahli yang berhati-hati agar tidak langsung menyebutnya kerja sama altruistik."
        },
        {
          pertanyaan: "According to paragraph 1, what benefit do trees receive from mycorrhizal fungi?",
          pilihan: ["Protection from leaf-eating insects", "Carbon-rich sugars created by fungal photosynthesis", "Additional sunlight through the forest canopy", "Greater access to nutrients such as phosphorus and nitrogen"],
          jawaban: "D",
          pembahasan: "Filamen jamur memperluas area penyerapan air dan mineral seperti fosfor dan nitrogen bagi akar pohon."
        },
        {
          pertanyaan: "The word \"conduits\" in paragraph 2 is closest in meaning to",
          pilihan: ["channels", "predators", "barriers", "shelters"],
          jawaban: "A",
          pembahasan: "\"Conduits\" berarti saluran atau jalur penghubung (channels) tempat gula berpindah antar pohon."
        },
        {
          pertanyaan: "Why does the author mention parasitic plants in paragraph 3?",
          pilihan: ["To explain why droughts kill shaded saplings", "To argue that fungi prefer parasitic plants over trees", "To show that mycorrhizal networks can be exploited unevenly", "To prove that competition is absent in tropical forests"],
          jawaban: "C",
          pembahasan: "Tumbuhan parasit menunjukkan bahwa jaringan tersebut juga dapat dimanfaatkan sepihak, sehingga tidak murni altruistik."
        },
        {
          pertanyaan: "Which statement is supported by paragraph 2 and paragraph 3?",
          pilihan: ["Fungi survive without receiving carbon from trees", "Redistributing nutrients may benefit the fungi's own survival", "Nutrient transfer only occurs between trees of the exact same species", "Shaded saplings supply most of the sugars to canopy trees"],
          jawaban: "B",
          pembahasan: "Paragraf 3 menekankan jamur mendistribusikan nutrien demi menstabilkan inangnya sendiri agar pasokan karbon tetap aman."
        }
      ]
    },
    {
      id: "r-016",
      tipe: "academic-passage",
      judul: "The Persistence of the Overland Silk Road",
      penulis: "TOEFL Bareng",
      bacaan: `Popular histories often depict the overland Silk Road as a single grand highway linking China and the Mediterranean, and assume it vanished abruptly once European mariners opened sea routes around Africa in the late fifteenth century. Archaeological evidence, however, paints a far more gradual and interconnected picture. Rather than one continuous corridor, overland trade relied on a shifting mosaic of regional caravans, oasis towns, and local brokers who exchanged goods across relatively short distances.

Sea routes across the Indian Ocean were not a sudden late-medieval replacement either; they had competed alongside—and frequently complemented—overland routes for well over a millennium. Bulk commodities such as ceramics, timber, and grain traveled far more economically by ship, whereas lightweight, high-value luxuries like silk, jade, and certain spices remained profitable on pack animals crossing arid interiors.

When maritime trade expanded in the sixteenth century, overland commerce did not simply collapse. Many inland cities continued to thrive as hubs for horses, cotton, paper, and silver exchanged between South, Central, and East Asia. What shifted was the long-distance monopoly: oceanic shipping captured the direct intercontinental market between Europe and East Asia, while inland routes adapted to serve dense regional economies that remained beyond the easy reach of deep-water ports.`,
      soal: [
        {
          pertanyaan: "What misconception does the passage challenge in paragraph 1?",
          pilihan: ["That oasis towns existed along Central Asian trade routes", "That merchants exchanged goods over short regional distances", "That European sailors reached Africa in the late fifteenth century", "That the overland Silk Road was a unified route that suddenly disappeared"],
          jawaban: "D",
          pembahasan: "Paragraf 1 meluruskan anggapan bahwa Jalur Sutra adalah satu jalan raya tunggal yang tiba-tiba lenyap."
        },
        {
          pertanyaan: "According to paragraph 2, why were ships preferred for items like ceramics and timber?",
          pilihan: ["Bulk goods could be moved more cheaply by sea", "Ships were unaffected by seasonal winds", "Overland traders refused to handle non-luxury products", "Ceramics were prohibited in oasis towns"],
          jawaban: "A",
          pembahasan: "Komoditas besar dan berat (bulk commodities) jauh lebih ekonomis diangkut melalui laut."
        },
        {
          pertanyaan: "The word \"complemented\" in paragraph 2 is closest in meaning to",
          pilihan: ["replaced", "restricted", "enhanced by working alongside", "ignored"],
          jawaban: "C",
          pembahasan: "\"Complemented\" berarti saling melengkapi satu sama lain."
        },
        {
          pertanyaan: "What happened to inland cities in the sixteenth century?",
          pilihan: ["They were abandoned as populations moved to ports", "They shifted focus toward strong regional overland trade", "They started building deep-water harbors", "They lost all access to silver and cotton"],
          jawaban: "B",
          pembahasan: "Paragraf 3 menjelaskan kota pedalaman tetap hidup sebagai pusat perdagangan regional untuk kuda, kapas, kertas, dan perak."
        },
        {
          pertanyaan: "Which of the following best describes the relationship between land and sea routes according to the passage?",
          pilihan: ["Only spices were ever traded on both networks", "Land routes replaced sea routes after the sixteenth century", "Sea routes eliminated all inland commerce immediately", "They served overlapping yet distinct economic niches over centuries"],
          jawaban: "D",
          pembahasan: "Keduanya beroperasi berdampingan selama lebih dari seribu tahun dengan ceruk komoditas dan jangkauan pasar yang berbeda."
        }
      ]
    },
    {
      id: "r-017",
      tipe: "academic-passage",
      judul: "Jevons' Paradox and Energy Efficiency",
      penulis: "TOEFL Bareng",
      bacaan: `Intuition suggests that making a machine more energy-efficient should reduce the total amount of fuel society consumes. Yet in 1865, British economist William Stanley Jevons observed the opposite trend in the coal industry: after James Watt improved the efficiency of the steam engine, Britain's overall coal consumption did not fall—it surged dramatically. This counterintuitive outcome is now known as Jevons' paradox, or in modern economics, a strong form of the rebound effect.

The mechanism behind the paradox is largely driven by price and expanded use. When a technological upgrade allows an engine, light bulb, or building to produce the same output with less energy, the effective cost of using that service declines. Lower costs encourage households and businesses to consume more of it and inspire entirely new applications. Cheaper lighting, for example, leads cities to illuminate streets and stadiums that would previously have remained dark at night.

Modern researchers emphasize that efficiency gains rarely cause a total rebound exceeding 100 percent in every sector; in many cases, improved refrigerators or insulated homes still deliver genuine net energy savings. Nevertheless, Jevons' paradox remains relevant to climate policy. Without complementary measures—such as fuel taxes, emissions caps, or shifts toward renewable power—engineers cannot assume that technological efficiency alone will guarantee lower resource use.`,
      soal: [
        {
          pertanyaan: "What prompted William Stanley Jevons to identify the paradox in 1865?",
          pilihan: ["More efficient steam engines coincided with higher total coal use", "Coal mines ran out of supply after steam engines appeared", "British factories refused to adopt James Watt's design", "Renewable energy replaced coal during the nineteenth century"],
          jawaban: "A",
          pembahasan: "Setelah mesin uap Watt lebih efisien, konsumsi batu bara Inggris justru melonjak tajam."
        },
        {
          pertanyaan: "Why does the author mention illuminating streets and stadiums in paragraph 2?",
          pilihan: ["To argue that modern LED bulbs are less efficient than old lamps", "To prove that sports stadiums waste the most electricity globally", "To show how lower effective energy costs encourage expanded usage", "To explain why electricity taxes were abolished in cities"],
          jawaban: "C",
          pembahasan: "Contoh penerangan jalan dan stadion menggambarkan bagaimana biaya efektif yang lebih murah menciptakan konsumsi baru."
        },
        {
          pertanyaan: "The word \"counterintuitive\" in paragraph 1 is closest in meaning to",
          pilihan: ["predictable", "contrary to common expectation", "mathematically unproven", "temporarily delayed"],
          jawaban: "B",
          pembahasan: "\"Counterintuitive\" berarti berlawanan dengan dugaan atau intuisi umum."
        },
        {
          pertanyaan: "According to paragraph 3, what is true about modern energy-efficiency upgrades?",
          pilihan: ["They always increase total energy use above original levels", "They raise the cost of running household appliances", "They make emissions caps unnecessary for climate policy", "They frequently achieve real net savings in areas like home insulation"],
          jawaban: "D",
          pembahasan: "Paragraf 3 menyebut banyak kasus seperti kulkas efisien dan insulasi rumah tetap menghasilkan penghematan energi bersih."
        },
        {
          pertanyaan: "What policy implication follows from the final sentence of the passage?",
          pilihan: ["Efficiency improvements should be paired with regulatory or market measures", "Efficiency research should be halted immediately", "Governments should discourage households from buying insulated homes", "Coal remains the cheapest source of long-term power"],
          jawaban: "A",
          pembahasan: "Efisiensi teknologi perlu dikombinasikan dengan kebijakan pendukung seperti pajak bahan bakar, batas emisi, atau energi terbarukan."
        }
      ]
    },
    {
      id: "r-018",
      tipe: "academic-passage",
      judul: "Birdsong and Acoustic Adaptation in Cities",
      penulis: "TOEFL Bareng",
      bacaan: `Songbirds rely on vocal signals to defend territories and attract mates, yet modern urban environments pose an acoustic challenge. Low-frequency rumble from traffic, construction equipment, and ventilation systems blankets city parks with persistent background noise. If a bird's song occupies the same low pitch range as passing trucks, crucial signals are masked before they ever reach intended listeners.

To overcome this interference, several urban bird species appear to alter how they sing. Ornithologists comparing city and rural populations of great tits and house finches have repeatedly measured higher minimum frequencies in urban songs—effectively shifting the melody above the traffic hum. Some species also sing more loudly during rush hour or adjust their daily schedules, beginning their morning chorus earlier before commuter noise peaks.

Whether these vocal adjustments represent rapid genetic evolution or learned behavioral flexibility remains an active question. Controlled playback experiments suggest that at least part of the shift is immediate: when researchers broadcast artificial low-frequency noise inside otherwise quiet habitats, individual birds often raise their pitch within minutes. Still, younger birds raised in noisy neighborhoods may also copy higher-pitched tutors, creating local urban dialects that persist across generations.`,
      soal: [
        {
          pertanyaan: "What problem do urban environments create for songbirds?",
          pilihan: ["City birds lose the ability to hear high-pitched calls", "Lack of nesting trees prevents morning singing", "Low-frequency background noise covers up their vocal signals", "Traffic forces birds to stop defending territories entirely"],
          jawaban: "C",
          pembahasan: "Bising berfrekuensi rendah dari lalu lintas menutupi (masks) sinyal suara burung."
        },
        {
          pertanyaan: "Which adaptation is NOT mentioned in paragraph 2?",
          pilihan: ["Raising the minimum pitch of a song", "Switching from vocal signals to visual wing displays", "Starting morning songs earlier in the day", "Singing at higher volume during busy traffic"],
          jawaban: "B",
          pembahasan: "Paragraf 2 tidak pernah menyebut burung beralih ke sinyal visual kepakan sayap."
        },
        {
          pertanyaan: "The word \"masked\" in paragraph 1 is closest in meaning to",
          pilihan: ["imitated", "amplified", "recorded", "obscured"],
          jawaban: "D",
          pembahasan: "\"Masked\" dalam konteks akustik berarti tertutup atau tersamarkan (obscured)."
        },
        {
          pertanyaan: "What do the controlled playback experiments indicate?",
          pilihan: ["Some pitch changes happen quickly as flexible behavior", "Birds require several generations to alter their song pitch", "Artificial noise permanently damages birds' hearing", "Rural birds sing at higher pitches than city birds"],
          jawaban: "A",
          pembahasan: "Burung menaikkan nada dalam hitungan menit saat diberi kebisingan buatan, menandakan fleksibilitas perilaku langsung."
        },
        {
          pertanyaan: "How might \"local urban dialects\" develop across generations?",
          pilihan: ["Genetic mutations occur only during playback experiments", "Birds migrate exclusively to quiet rural areas each spring", "Juveniles imitate the higher-pitched songs of adults around them", "Traffic noise causes adult birds to abandon their nests"],
          jawaban: "C",
          pembahasan: "Burung muda yang tumbuh di lingkungan bising meniru tutor bernada lebih tinggi sehingga membentuk dialek perkotaan."
        }
      ]
    },

    {
      id: "r-019",
      tipe: "complete-words",
      judul: "Biases in Eyewitness Memory",
      penulis: "TOEFL Bareng",
      teks: `Legal systems have traditionally treated confident eyewitness testimony as compelling evidence in courtrooms. Psychological research over the past several decades, how[ever], reveals th[at] human mem[ory] does n[ot] function li[ke] a video rec[order]. Instead, recollections are reconstructed ea[ch] time they are recalled, making them vulnerable to subtle sugges[tions] introduced dur[ing] questioning. Even lead[ing] phrasing from an interviewer can unintentionally alter specific details a witness later claims to have seen clearly.`
    },
    {
      id: "r-020",
      tipe: "complete-words",
      judul: "How Estuaries Protect Coastlines",
      penulis: "TOEFL Bareng",
      teks: `Estuaries form where freshwater rivers meet the ocean, creating sheltered zones of brackish water teeming with marine life. Beyond serving as nurs[eries] for commercially val[uable] fish, these coastal eco[systems] act as natu[ral] buffers aga[inst] severe storms. Dense vegetation and shallow mud[flats] absorb wave ener[gy] and trap excess sedi[ment] carried down[stream]. Preserving healthy estuaries there[fore] lowers flooding risks for nearby towns while filtering pollutants before they reach the open sea.`
    },
    {
      id: "r-021",
      tipe: "complete-words",
      judul: "The Rise of Vernacular Print",
      penulis: "TOEFL Bareng",
      teks: `Before movable metal type reached Europe in the mid-fifteenth century, scholarly manuscripts were copied by hand and written predominantly in Latin. As commercial print shops expan[ded], publishers discovered a much lar[ger] audience eager for books in everyday regional lan[guages]. Producing affordable editions of history, medi[cine], and poetry dra[matically] broadened lit[eracy] outside elite circles. Over ti[me], this sh[ift] helped stand[ardize] regional spelling and gram[mar] across entire nations.`
    },
    {
      id: "r-022",
      tipe: "daily-life",
      judul: "Syllabus Notice: Peer Review & Late Policy",
      penulis: "TOEFL Bareng",
      bacaan: `COURSE POLICY UPDATE — SOCIOLOGY 214
To encourage timely feedback before final drafts are due, students must upload a complete rough draft to the peer-review folder by 11:59 p.m. on Tuesday, October 21. Each student will then be randomly paired with two classmates and must submit written comments by Friday at 5:00 p.m.

Please note that rough drafts submitted more than two hours late will not be included in the automated pairing cycle; students who miss the cutoff may still receive instructor feedback during office hours, though they will forfeit the 10-point peer-review credit. Final papers remain eligible for a one-time 48-hour extension if requested via email at least 24 hours before the final deadline.`,
      soal: [
        {
          pertanyaan: "What happens if a student uploads a rough draft at 2:30 a.m. on Wednesday, October 22?",
          pilihan: ["The student receives half of the peer-review points", "The student is excluded from automated peer pairing and loses 10 points", "The student is automatically granted a 48-hour final extension", "The student is dropped from Sociology 214"],
          jawaban: "B",
          pembahasan: "Terlambat lebih dari 2 jam dari 11:59 p.m. Selasa (lewat 1:59 a.m. Rabu) membuat draf tidak masuk siklus pairing otomatis dan kehilangan 10 poin."
        },
        {
          pertanyaan: "What must a student do to obtain a 48-hour extension on the final paper?",
          pilihan: ["Complete three peer reviews instead of two", "Meet the instructor in person before October 21", "Upload a revised draft directly to the public folder", "Email a request at least one day ahead of the final deadline"],
          jawaban: "D",
          pembahasan: "Perpanjangan satu kali selama 48 jam harus diminta lewat email setidaknya 24 jam sebelum tenggat akhir."
        },
        {
          pertanyaan: "Which option remains available to a student who misses the peer-review cutoff?",
          pilihan: ["Getting feedback from the instructor during office hours", "Manually selecting two classmates on Saturday", "Submitting peer comments for extra credit in December", "Reopening the automated portal on Friday"],
          jawaban: "A",
          pembahasan: "Mahasiswa yang melewatkan batas waktu tetap bisa memperoleh umpan balik dosen saat jam konsultasi (office hours)."
        }
      ]
    },
    {
      id: "r-023",
      tipe: "daily-life",
      judul: "Team Message Thread: Poster Printing Logistics",
      penulis: "TOEFL Bareng",
      bacaan: `GROUP CHAT — CAPSTONE DESIGN TEAM
Maya (10:12 AM): Quick update—the campus print shop told me their wide-format plotter is down until tomorrow afternoon.
Lucas (10:14 AM): Seriously? Our poster presentation starts at 9:00 AM Thursday! Can we try the copy center on Oak Street?
Maya (10:16 AM): I already called them. They can print matte vinyl by Wednesday at 4:00 PM if we send the PDF before 2:00 PM today, but it's $28 more than the campus rate.
Priya (10:19 AM): Our department mini-grant still has $45 left in the supply budget. Let's check with Dr. Okafor whether we can expense the difference and send the file right after our noon check-in.
Lucas (10:21 AM): Sounds good. I'll export the high-resolution PDF now and double-check the chart fonts before noon.`,
      soal: [
        {
          pertanyaan: "Why can't the team print their poster at the campus print shop right away?",
          pilihan: ["The shop ran out of matte vinyl paper", "The campus shop charges $28 more than Oak Street", "The large-format printer is out of service until tomorrow afternoon", "Dr. Okafor has not approved the poster design yet"],
          jawaban: "C",
          pembahasan: "Plotter format lebar di tempat cetak kampus sedang rusak (down) hingga besok sore."
        },
        {
          pertanyaan: "What deadline does the team face to get the poster printed on Oak Street by Wednesday afternoon?",
          pilihan: ["Picking up the grant receipt by 9:00 AM Thursday", "Sending the PDF file before 2:00 PM today", "Revising all charts by 10:15 AM today", "Paying cash before noon tomorrow"],
          jawaban: "B",
          pembahasan: "Toko di Oak Street sanggup selesai Rabu jam 4 sore jika PDF dikirim sebelum jam 2 siang hari ini."
        },
        {
          pertanyaan: "What can be inferred from Priya's message?",
          pilihan: ["The team has already spent its entire department grant", "The presentation has been postponed to Friday", "Dr. Okafor owns the Oak Street copy center", "The extra printing cost may be covered by remaining grant funds"],
          jawaban: "D",
          pembahasan: "Masih ada sisa $45 di anggaran mini-grant departemen sehingga selisih $28 berpeluang ditanggung anggaran tersebut."
        }
      ]
    },
    {
      id: "r-024",
      tipe: "daily-life",
      judul: "Housing Notice: Roof Solar Installation",
      penulis: "TOEFL Bareng",
      bacaan: `WESTWOOD RESIDENCE HALL — FACILITY NOTICE
From Monday, November 3 through Friday, November 14, licensed contractors will install solar panels on the roof of Westwood Hall. Work will occur strictly between 8:00 a.m. and 4:30 p.m. on weekdays, with no weekend activity scheduled.

During this period, the fourth-floor study lounge will serve as a staging point for electrical wiring and will remain closed to residents. Quiet alternative study space has been arranged in the lower-level seminar room, accessible with your regular room fob. Residents living on the fourth floor who anticipate needing daytime silence for remote exams may reserve complimentary noise-canceling headphones from the front desk starting October 29.`,
      soal: [
        {
          pertanyaan: "Who is most likely to experience daytime noise disruptions during early November?",
          pilihan: ["Residents occupying rooms on the fourth floor", "Students visiting Westwood Hall only on weekends", "Staff working inside the lower-level seminar room after 5 p.m.", "Contractors arriving before 7 a.m."],
          jawaban: "A",
          pembahasan: "Pengumuman secara khusus menyediakan headphone peredam bising bagi penghuni lantai empat untuk jam siang."
        },
        {
          pertanyaan: "What is required to use the temporary study space in the lower level?",
          pilihan: ["Submitting a reservation a week in advance", "Showing an exam schedule to the contractors", "Using a standard resident room fob", "Picking up a special visitor badge from October 29"],
          jawaban: "C",
          pembahasan: "Ruang belajar alternatif di lantai bawah dapat diakses menggunakan fob kamar biasa."
        },
        {
          pertanyaan: "Which statement is TRUE about the installation schedule?",
          pilihan: ["Work continues on Saturdays to finish sooner", "No work is scheduled after 4:30 p.m. on weekdays", "The fourth-floor lounge remains open during mornings", "Headphones cannot be reserved until November 14"],
          jawaban: "B",
          pembahasan: "Pekerjaan hanya berlangsung hari kerja pukul 08:00–16:30 tanpa aktivitas akhir pekan."
        }
      ]
    },
    {
      id: "r-025",
      tipe: "academic-passage",
      judul: "Cognitive Load and the Myth of Multitasking",
      penulis: "TOEFL Bareng",
      bacaan: `Many students insist that they study effectively while answering text messages, streaming video lectures, and checking social media simultaneously. Cognitive neuroscientists, however, draw a sharp distinction between genuine multitasking and rapid task-switching. Except when combining an automatic motor habit like walking with a mental task like listening to music, the human brain cannot consciously process two demanding streams of symbolic information at the exact same moment.

What feels like parallel processing is actually a sequence of swift reallocations of working memory. Each time attention jumps from an academic article to an incoming notification and back again, the brain incurs what researchers term a "switch cost." Neural networks must briefly disengage from the prior mental model, load the rules of the new task, and then rebuild context upon returning. Even when individual switches take only fractions of a second, accumulating dozens per hour markedly slows reading comprehension and raises error rates.

Interestingly, chronic heavy multitaskers often perform worse on attention-filtering tests than peers who focus sequentially. They do not develop stronger mental agility; rather, they appear to lose the habit of blocking out irrelevant cues. For learners tackling unfamiliar material, creating uninterrupted blocks of single-task focus therefore produces deeper understanding in less total time.`,
      soal: [
        {
          pertanyaan: "According to paragraph 1, when can humans genuinely perform two activities at once?",
          pilihan: ["When both tasks involve reading dense academic symbols", "When audio lectures are played at double speed", "When students practice checking notifications every minute", "When one activity is an automatic habit paired with a lighter mental task"],
          jawaban: "D",
          pembahasan: "Paragraf 1 memberi pengecualian ketika kebiasaan motorik otomatis (seperti berjalan) digabung dengan aktivitas mental ringan (mendengarkan musik)."
        },
        {
          pertanyaan: "What is meant by a \"switch cost\" in paragraph 2?",
          pilihan: ["The mental delay and error increase caused by shifting attention between tasks", "The financial fee charged for multitasking software", "The energy gained from rotating between difficult subjects", "The time required to silence mobile notifications permanently"],
          jawaban: "A",
          pembahasan: "Switch cost merujuk pada jeda kognitif saat otak melepas konteks lama, memuat tugas baru, lalu membangun kembali konteks awal."
        },
        {
          pertanyaan: "The word \"reallocations\" in paragraph 2 is closest in meaning to",
          pilihan: ["eliminations", "postponements", "redistributions", "recordings"],
          jawaban: "C",
          pembahasan: "\"Reallocations\" berarti pengalihan atau pembagian ulang (redistributions) kapasitas memori kerja."
        },
        {
          pertanyaan: "What unexpected finding about heavy multitaskers is reported in paragraph 3?",
          pilihan: ["They read unfamiliar articles twice as fast as single-taskers", "They struggle more than peers to ignore irrelevant signals", "They become better at filtering irrelevant distractions over time", "They rarely experience switch costs during exams"],
          jawaban: "B",
          pembahasan: "Heavy multitaskers justru lebih buruk dalam tes penyaringan perhatian karena kesulitan memblokir sinyal yang tidak relevan."
        },
        {
          pertanyaan: "What is the author's primary purpose in this passage?",
          pilihan: ["To encourage developers to build faster messaging apps", "To compare different models of short-term auditory memory", "To prove that walking prevents students from remembering lectures", "To explain why task-switching impairs learning and favor focused study"],
          jawaban: "D",
          pembahasan: "Penulis menjelaskan konsep task-switching dan switch cost untuk menegaskan keunggulan belajar fokus satu tugas."
        }
      ]
    },
    {
      id: "r-026",
      tipe: "academic-passage",
      judul: "The Little Ice Age and European Agriculture",
      penulis: "TOEFL Bareng",
      bacaan: `Between roughly 1300 and 1850, much of the Northern Hemisphere experienced an extended period of cooler average temperatures known as the Little Ice Age. Unlike a true glacial epoch, ice sheets did not swallow entire continents; rather, winters grew longer, alpine glaciers crept forward in valleys, and weather patterns became notably less predictable from decade to decade.

For pre-industrial farming societies operating close to subsistence margins, even a drop of one degree Celsius carried severe consequences. Shortened growing seasons delayed wheat harvests into wet autumn months, allowing fungal blights to spoil stored grain. Regions heavily dependent on a single staple crop faced recurring famines when consecutive cold summers struck. Yet climate stress did not affect every region identically. In parts of northern Europe, particularly the Low Countries, persistent volatility spurred agricultural experimentation.

Farmers in the Netherlands and England began rotating grain with nitrogen-fixing legumes, draining marshes, and integrating livestock manure systematically to maintain soil fertility. Equally important, merchants diversified imports and built sturdy granaries to buffer bad years. Historians thus emphasize that while the Little Ice Age imposed genuine ecological hardship, human outcomes depended heavily on institutional flexibility and trade networks.`,
      soal: [
        {
          pertanyaan: "How did the Little Ice Age differ from a full glacial epoch?",
          pilihan: ["Massive ice sheets did not cover entire continents", "Temperatures increased slightly during winter months", "Weather patterns remained completely steady for centuries", "Only the Southern Hemisphere experienced cooling"],
          jawaban: "A",
          pembahasan: "Paragraf 1 menjelaskan lapisan es tidak menelan benua utuh; dampaknya berupa musim dingin lebih panjang dan cuaca tak menentu."
        },
        {
          pertanyaan: "According to paragraph 2, why was a one-degree drop in temperature so damaging to pre-industrial farmers?",
          pilihan: ["Grain prices immediately fell below zero", "Livestock could no longer graze indoors during winter", "Delayed harvests exposed crops to autumn rain and spoilage", "Ocean levels rose and flooded coastal cities"],
          jawaban: "C",
          pembahasan: "Musim tanam memendek sehingga panen mundur ke musim gugur yang basah, memicu kerusakan akibat jamur."
        },
        {
          pertanyaan: "The word \"volatility\" in paragraph 2 is closest in meaning to",
          pilihan: ["predictability", "instability", "generosity", "permanence"],
          jawaban: "B",
          pembahasan: "\"Volatility\" berarti ketidakstabilan atau perubahan cuaca yang sulit diprediksi."
        },
        {
          pertanyaan: "Why does the author discuss farmers in the Netherlands and England?",
          pilihan: ["To explain why single-crop farming succeeded everywhere", "To show that northern Europe avoided the Little Ice Age completely", "To argue that draining marshes caused colder winters", "To illustrate how some societies adapted innovatively to climate stress"],
          jawaban: "D",
          pembahasan: "Contoh rotasi tanaman, drainase, dan lumbung menunjukkan adaptasi pertanian dan institusi dalam menghadapi tekanan iklim."
        },
        {
          pertanyaan: "What general conclusion do historians draw in the final sentence?",
          pilihan: ["Agricultural outcomes reflected both climate stress and human adaptability", "Ecological shocks always eliminate regional trade networks", "Modern fertilizers were invented during the fourteenth century", "Granaries alone prevented every famine in Europe"],
          jawaban: "A",
          pembahasan: "Dampak akhirnya sangat ditentukan oleh fleksibilitas institusi dan jaringan perdagangan selain kondisi iklim."
        }
      ]
    },
    {
      id: "r-027",
      tipe: "academic-passage",
      judul: "Bioluminescence in the Midnight Zone",
      penulis: "TOEFL Bareng",
      bacaan: `More than 1,000 meters beneath the ocean surface lies the bathypelagic, or midnight zone, a realm where sunlight never penetrates. Yet far from being uniformly dark, surveys using deep-sea submersibles suggest that over three-quarters of midwater marine species generate their own light through bioluminescence. This cold light arises from an enzymatic chemical reaction—typically involving a molecule called luciferin and oxygen—that releases energy almost entirely as blue-green wavelengths rather than heat.

Blue-green light dominates deep oceans for a straightforward physical reason: shorter red and yellow wavelengths are rapidly absorbed by water molecules, whereas blue-green light travels much farther without fading. Organisms exploit this property for strikingly diverse purposes. Some squid release glowing clouds of mucus to distract pursuing predators while escaping into the shadows. Others, such as the anglerfish, dangle a luminous lure near their jaws to draw curious prey within striking range.

Perhaps the subtlest use is counter-illumination. Viewed from below against the faint twilight filtering into upper layers, a fish's dark belly normally creates an obvious silhouette. Hatchetfish eliminate that outline by emitting downward light matched precisely to the brightness and color of the water overhead—effectively turning their own glow into camouflage.`,
      soal: [
        {
          pertanyaan: "What is true about the chemical reaction that produces bioluminescence?",
          pilihan: ["It mainly produces red and yellow wavelengths", "It requires direct sunlight to trigger luciferin", "It converts almost all energy into visible light with very little heat", "It occurs only among predators living above 100 meters"],
          jawaban: "C",
          pembahasan: "Paragraf 1 menyebut cahaya dingin (cold light) melepaskan energi hampir seluruhnya sebagai cahaya biru-hijau, bukan panas."
        },
        {
          pertanyaan: "Why do most bioluminescent marine species emit blue-green light?",
          pilihan: ["It warms the cold deep-sea water around them", "It travels farther underwater than longer red wavelengths", "Predators are unable to detect blue-green light", "It is the cheapest color for squid to synthesize"],
          jawaban: "B",
          pembahasan: "Gelombang merah/kuning cepat diserap air, sedangkan cahaya biru-hijau menempuh jarak jauh di bawah laut."
        },
        {
          pertanyaan: "The word \"subtlest\" in paragraph 3 is closest in meaning to",
          pilihan: ["brightest", "most aggressive", "loudest", "most delicate and ingenious"],
          jawaban: "D",
          pembahasan: "\"Subtlest\" merujuk pada fungsi paling halus dan cerdik (penyamaran cahaya / counter-illumination)."
        },
        {
          pertanyaan: "How does counter-illumination protect hatchetfish from predators below?",
          pilihan: ["It matches downward glow to ambient light, erasing their silhouette", "It blinds predators with a sudden bright flash", "It releases sticky mucus clouds into the water", "It mimics the shape of an anglerfish lure"],
          jawaban: "A",
          pembahasan: "Ikan hatchetfish memancarkan cahaya ke bawah yang cocok dengan cahaya sekitar sehingga bayangan gelap tubuhnya menghilang."
        },
        {
          pertanyaan: "Which function of bioluminescence is NOT discussed in the passage?",
          pilihan: ["Distracting predators", "Attracting prey", "Navigating long seasonal migrations", "Camouflaging a silhouette"],
          jawaban: "C",
          pembahasan: "Bacaan membahas pengecohan predator, pemancing mangsa, dan kamuflase siluet—tidak membahas navigasi migrasi."
        }
      ]
    },
    {
      id: "r-028",
      tipe: "academic-passage",
      judul: "Double-Entry Bookkeeping and Commercial Trust",
      penulis: "TOEFL Bareng",
      bacaan: `Accounting rarely features in dramatic narratives about the Renaissance, yet many economic historians rank double-entry bookkeeping among the period's most transformative innovations. Codified by the Italian mathematician Luca Pacioli in 1494, the system was already widely practiced by Venetian merchants who needed a reliable method to track complex ventures spanning Mediterranean ports.

Under earlier single-entry ledgers, traders merely jotted down cash received and paid out, much like a personal diary. That approach made arithmetic errors easy to miss and gave investors little way to distinguish true profit from temporary cash flow. Double-entry bookkeeping solved both flaws by recording every transaction twice: once as a debit in one account and simultaneously as an equal credit in another. Because both sides of the ledger always had to balance, even a single misrecorded digit immediately flagged a discrepancy.

Beyond catching honest mistakes, the standardized format fostered institutional trust. Wealthy backers could evaluate a distant merchant's financial health without personally accompanying every ship or warehouse inventory. By lowering the risk of fraud and misunderstanding, double-entry accounting helped unlock the pooled capital and long-distance partnerships that powered early modern commerce.`,
      soal: [
        {
          pertanyaan: "What role did Luca Pacioli play in the history of double-entry bookkeeping?",
          pilihan: ["He invented it solely for Mediterranean shipbuilders", "He formally documented a system Venetian merchants already used", "He banned single-entry ledgers across Renaissance Italy", "He financed the first international banking partnership"],
          jawaban: "B",
          pembahasan: "Pacioli mengkodifikasi/mendokumentasikan sistem yang sudah banyak dipraktikkan pedagang Venesia."
        },
        {
          pertanyaan: "What weakness of single-entry ledgers is highlighted in paragraph 2?",
          pilihan: ["They required expensive printed ledger books", "They forced merchants to travel without investors", "They could only record credit transactions, not cash", "They obscured true profitability and left errors undetected"],
          jawaban: "D",
          pembahasan: "Buku tunggal membuat kesalahan hitung mudah terlewat dan sulit membedakan laba nyata dari arus kas sementara."
        },
        {
          pertanyaan: "The word \"discrepancy\" in paragraph 2 is closest in meaning to",
          pilihan: ["mismatch", "profit", "agreement", "deposit"],
          jawaban: "A",
          pembahasan: "\"Discrepancy\" berarti ketidaksesuaian atau selisih angka (mismatch)."
        },
        {
          pertanyaan: "How did double-entry bookkeeping affect relationships between merchants and investors?",
          pilihan: ["Investors had to inspect every ship personally", "Merchants stopped needing capital from outside backers", "Investors could assess distant businesses more confidently", "Partnerships were restricted to single local cities"],
          jawaban: "C",
          pembahasan: "Format standar menumbuhkan kepercayaan sehingga investor bisa menilai kondisi keuangan tanpa ikut langsung di tiap kapal."
        },
        {
          pertanyaan: "What can be inferred about the broader economic impact of the innovation?",
          pilihan: ["It eliminated all commercial fraud in Europe immediately", "It enabled larger-scale, multi-investor trade networks to expand", "It slowed down shipping between Mediterranean ports", "It was abandoned once printed currency appeared"],
          jawaban: "B",
          pembahasan: "Dengan menurunkan risiko penipuan dan salah paham, sistem ini membuka jalan bagi pengumpulan modal bersama dan kemitraan jarak jauh."
        }
      ]
    },
    {
      "id": "r-029",
      "tipe": "complete-words",
      "judul": "Why Bread Dough Rises",
      "penulis": "Claude (AI)",
      "teks": "Bread becomes soft and light because of a tiny living organism called yeast. When ye[ast] is mi[xed] into do[ugh], it beg[ins] to fe[ed] on sug[ars] in t[he] flour. A[s] it ea[ts], it prod[uces] a gas called carbon dioxide. The stretchy dough traps the bubbles, so the loaf slowly grows larger. Warm temperatures speed up this process, while cold ones slow it down. In the hot oven, the yeast dies, but the holes made by the gas remain in the finished bread."
    },
    {
      "id": "r-030",
      "tipe": "complete-words",
      "judul": "The Pull Behind the Tides",
      "penulis": "Claude (AI)",
      "teks": "Anyone who spends a day at the beach may notice that the sea slowly moves up and down. These cha[nges] are cal[led] tides, a[nd] they a[re] caused mai[nly] by t[he] Moon. I[ts] gravity pu[lls] on Ea[rth] and i[ts] oceans, creating bulges of water. As the planet turns, coastlines pass through these bulges. Many places therefore have two high tides each day. The Sun also plays a smaller role, making tides stronger when it lines up with the Moon."
    },
    {
      "id": "r-031",
      "tipe": "complete-words",
      "judul": "A Second Life for Glass",
      "penulis": "Claude (AI)",
      "teks": "Glass is one of the few common materials that can be recycled again and again without losing quality. Used bot[tles] are fi[rst] sorted b[y] color a[nd] then bro[ken] into sm[all] pieces kn[own] as cullet. Mach[ines] remove lab[els], metal ca[ps], and other unwanted items. The clean cullet is then melted with fresh raw materials and shaped into new containers. Because cullet melts at a lower temperature than those materials, factories that use more of it can save a considerable amount of energy."
    },
    {
      "id": "r-032",
      "tipe": "complete-words",
      "judul": "How Camels Cope with Heat",
      "penulis": "Claude (AI)",
      "teks": "Camels are well suited to life in deserts, where water is scarce and temperatures change sharply. Contrary t[o] popular bel[ief], their hu[mps] do n[ot] store wa[ter] but f[at], which c[an] supply ene[rgy] when fo[od] is ha[rd] to find. A camel can also let its body temperature rise considerably during the day. This reduces the need to sweat. At night, the stored heat escapes into the cool air. Thick fur on the back provides further protection by blocking sunlight before it reaches the skin."
    },
    {
      "id": "r-033",
      "tipe": "complete-words",
      "judul": "Why Honey Lasts So Long",
      "penulis": "Claude (AI)",
      "teks": "Unlike most foods, honey can remain safe to eat for many years if it is stored in a sealed container. Its sec[ret] lies par[tly] in i[ts] very l[ow] water con[tent]. Because ho[ney] is s[o] rich i[n] sugar, i[t] draws moisture out o[f] most bacteria that land in it. It is also fairly acidic, which further discourages their growth. Bees create these conditions by fanning nectar with their wings until much of the water evaporates. If honey absorbs moisture from the air, however, it may begin to ferment."
    },
    {
      "id": "r-034",
      "tipe": "complete-words",
      "judul": "Records Written in Wood",
      "penulis": "Claude (AI)",
      "teks": "The trunk of a tree holds a detailed record of the conditions in which it grew. In ma[ny] climates, a tr[ee] adds o[ne] ring ea[ch] year. Wi[de] rings usu[ally] indicate favo[rable] seasons, whe[reas] narrow on[es] often sug[gest] drought or cold. By matching overlapping patterns from living trees and old timber, researchers can build timelines stretching back thousands of years. These sequences help archaeologists estimate when the wood in ancient buildings was cut, and they also offer climate scientists evidence about periods before weather instruments existed."
    },
    {
      "id": "r-035",
      "tipe": "complete-words",
      "judul": "Archives Frozen in Ice",
      "penulis": "Claude (AI)",
      "teks": "Deep within the ice sheets of Greenland and Antarctica lies a remarkably detailed archive of Earth's past. Each ye[ar], falling sn[ow] buries ear[lier] layers, grad[ually] compressing th[em] into i[ce]. Tiny bub[bles] trapped dur[ing] this pro[cess] preserve sam[ples] of ancient air. By extracting long cylinders, known as cores, scientists can measure how concentrations of gases such as carbon dioxide have varied. Volcanic ash found in particular layers serves as a time marker, allowing records from distant sites to be compared with considerable precision."
    },
    {
      "id": "r-036",
      "tipe": "daily-life",
      "judul": "Email: Parking Permit Renewal",
      "penulis": "Claude (AI)",
      "bacaan": "From: Campus Parking Office\nSubject: Your permit expires soon\n\nYour student parking permit expires on January 31. You can renew it online starting January 5. The price is the same as last year. New permits will not be mailed. Instead, our cameras will read your license plate, so please check that the plate number in your account is correct, especially if you have changed cars.",
      "soal": [
        {
          "pertanyaan": "What is the main purpose of the email?",
          "pilihan": [
            "To invite students to sell their old cars",
            "To remind students to renew a permit",
            "To report a problem with parking cameras",
            "To announce a higher price for parking"
          ],
          "jawaban": "B",
          "pembahasan": "Email mengingatkan bahwa izin parkir segera habis dan bisa diperpanjang daring."
        },
        {
          "pertanyaan": "What should a student with a different car do?",
          "pilihan": [
            "Pay an additional fee for the second car",
            "Wait for a new permit to arrive by mail",
            "Visit the parking office before January 5",
            "Update the plate number in the account"
          ],
          "jawaban": "D",
          "pembahasan": "Kamera membaca pelat nomor, jadi nomor pelat di akun harus diperbarui."
        }
      ]
    },
    {
      "id": "r-037",
      "tipe": "daily-life",
      "judul": "Notice: Dining Hall Changes",
      "penulis": "Claude (AI)",
      "bacaan": "NORTH DINING HALL\n\nStarting Monday, hot breakfast will be served from 7:00 to 10:30 on weekdays, thirty minutes later than before. A new soup and salad counter will open near the windows at lunchtime. Because the counter needs space, the coffee machines are moving next to the main entrance. Weekend hours will not change.",
      "soal": [
        {
          "pertanyaan": "How will weekday breakfast change?",
          "pilihan": [
            "It will begin earlier than it did before",
            "It will move to a spot near the windows",
            "It will include a new soup and salad menu",
            "It will end later than it did before"
          ],
          "jawaban": "D",
          "pembahasan": "Sarapan kini sampai 10.30, tiga puluh menit lebih lambat dari sebelumnya."
        },
        {
          "pertanyaan": "Why are the coffee machines being moved?",
          "pilihan": [
            "To let people buy coffee after closing",
            "To replace machines that are now broken",
            "To make room for a new food counter",
            "To shorten the lines on weekend mornings"
          ],
          "jawaban": "C",
          "pembahasan": "Konter sup dan salad membutuhkan tempat."
        }
      ]
    },
    {
      "id": "r-038",
      "tipe": "daily-life",
      "judul": "Text Messages: Borrowing a Camera",
      "penulis": "Claude (AI)",
      "bacaan": "Dina (2:14 p.m.): Are you still using the department camera? I need one for my interview project on Friday.\nMarco (2:20 p.m.): I have it until tomorrow. I can't hand it to you directly, though. It has to go back to the media desk first.\nDina (2:21 p.m.): No problem. I'll reserve it now so nobody else gets it.\nMarco (2:23 p.m.): Good idea. Ask for an extra battery too. This one runs out fast.",
      "soal": [
        {
          "pertanyaan": "Why can't Marco give the camera straight to Dina?",
          "pilihan": [
            "Its battery has to be replaced by a technician",
            "It must be returned to the media desk first",
            "Another student has already reserved it",
            "He needs it for an interview of his own on Friday"
          ],
          "jawaban": "B",
          "pembahasan": "Marco menyebut kamera harus dikembalikan dulu ke meja media."
        },
        {
          "pertanyaan": "What does Marco suggest Dina do?",
          "pilihan": [
            "Choose a different camera",
            "Request a second battery",
            "Meet him at the media desk",
            "Move the interview to Thursday"
          ],
          "jawaban": "B",
          "pembahasan": "Marco menyarankan meminta baterai tambahan karena baterainya cepat habis."
        }
      ]
    },
    {
      "id": "r-039",
      "tipe": "daily-life",
      "judul": "Flyer: Intramural Volleyball",
      "penulis": "Claude (AI)",
      "bacaan": "SPRING INTRAMURAL VOLLEYBALL\n\nTeams of six to ten players may register from February 2 to February 13. No team yet? Sign up as an individual, and we will place you on one. Games are played on Tuesday and Thursday evenings in the East Gym. Each team captain must attend a short rules meeting on February 17. A team that misses two games without notice will be removed from the schedule. There is no registration fee, but every player must complete an online health form before the first game.",
      "soal": [
        {
          "pertanyaan": "What can a student without a team do?",
          "pilihan": [
            "Play on Tuesdays as a substitute player",
            "Wait until a team drops out of the league",
            "Register alone and be assigned to one",
            "Attend the captains' meeting to find one"
          ],
          "jawaban": "C",
          "pembahasan": "Pendaftar perorangan akan ditempatkan di sebuah tim."
        },
        {
          "pertanyaan": "What is required of every player?",
          "pilihan": [
            "Filling out a health form online",
            "Playing on both evenings each week",
            "Attending the rules meeting in person",
            "Paying a small fee when registering"
          ],
          "jawaban": "A",
          "pembahasan": "Setiap pemain wajib mengisi formulir kesehatan daring sebelum pertandingan pertama."
        },
        {
          "pertanyaan": "Under what condition would a team be removed?",
          "pilihan": [
            "It registers fewer than ten players in total",
            "It skips two games without telling anyone",
            "Its captain arrives late to the rules meeting",
            "It asks to change its game night twice"
          ],
          "jawaban": "B",
          "pembahasan": "Tim yang absen dua kali tanpa pemberitahuan dikeluarkan dari jadwal."
        }
      ]
    },
    {
      "id": "r-040",
      "tipe": "daily-life",
      "judul": "Notice: New Laundry Payment System",
      "penulis": "Claude (AI)",
      "bacaan": "To all residents of Maple Hall:\n\nOn March 3, the coin slots on our washers and dryers will be removed. Machines will then accept payment only through the CampusWash app. Any money remaining on old laundry cards cannot be transferred automatically. To get a refund, bring your card to the front desk by March 20. The app will also send an alert when your cycle ends. Please collect your clothes promptly, since others may be waiting.",
      "soal": [
        {
          "pertanyaan": "What will happen to the washers on March 3?",
          "pilihan": [
            "They will be replaced by newer ones",
            "They will be moved to the front desk",
            "They will stop taking coins",
            "They will be free to use for a week"
          ],
          "jawaban": "C",
          "pembahasan": "Slot koin akan dilepas, jadi mesin tidak lagi menerima koin."
        },
        {
          "pertanyaan": "What should residents do about money left on an old card?",
          "pilihan": [
            "Use it on the dryers until the end of March",
            "Take the card to the desk for a refund",
            "Add the balance to the app before March 3",
            "Wait for it to appear in the app by itself"
          ],
          "jawaban": "B",
          "pembahasan": "Saldo tidak dipindahkan otomatis; kartu dibawa ke meja depan untuk pengembalian dana."
        },
        {
          "pertanyaan": "What is suggested about the app's alert?",
          "pilihan": [
            "It will charge users who arrive too late",
            "It shows which resident used a machine last",
            "It can help people free machines sooner",
            "It replaces the need to pay for drying"
          ],
          "jawaban": "C",
          "pembahasan": "Notifikasi muncul saat cucian selesai, dan penghuni diminta segera mengambil pakaian karena orang lain menunggu."
        }
      ]
    },
    {
      "id": "r-041",
      "tipe": "daily-life",
      "judul": "Ticket Confirmation: Student Theater",
      "penulis": "Claude (AI)",
      "bacaan": "Thank you for your order!\n\nShow: The Lantern Keeper (student production)\nDate: Saturday, April 11, 7:30 p.m.\nSeats: 2, balcony\n\nDoors open at 7:00. Latecomers will be seated only during the intermission. Tickets cannot be refunded, but you may exchange them for another performance up to 24 hours before the show. The balcony is reached by stairs only; if you need step-free seating, contact the box office and we will move you to the ground floor at no charge.",
      "soal": [
        {
          "pertanyaan": "What happens to a person who arrives after the show has started?",
          "pilihan": [
            "They are moved to a seat on the ground floor",
            "They must exchange the ticket for another night",
            "They are offered a refund at the box office",
            "They must wait until the break to be seated"
          ],
          "jawaban": "D",
          "pembahasan": "Yang terlambat baru diantar ke kursi saat jeda (intermission)."
        },
        {
          "pertanyaan": "What can the buyer do if unable to attend on April 11?",
          "pilihan": [
            "Collect free tickets at the door later",
            "Switch to another performance in advance",
            "Sell the tickets back during intermission",
            "Get the money back up to a day before"
          ],
          "jawaban": "B",
          "pembahasan": "Tiket tidak bisa di-refund, tetapi bisa ditukar paling lambat 24 jam sebelumnya."
        },
        {
          "pertanyaan": "Why might the buyer contact the box office?",
          "pilihan": [
            "To request seats that do not require stairs",
            "To ask how long the performance will last",
            "To add a third ticket at a student price",
            "To find out what time the doors will open"
          ],
          "jawaban": "A",
          "pembahasan": "Balkon hanya bisa dicapai lewat tangga; kursi tanpa anak tangga bisa diminta ke loket."
        }
      ]
    },
    {
      "id": "r-042",
      "tipe": "daily-life",
      "judul": "Community Garden Plots Available",
      "penulis": "Claude (AI)",
      "bacaan": "Hillside Community Garden has eight plots open for the coming season. Each costs $30, which covers water and shared tools; seeds are not included. Gardeners are expected to keep their plots weeded and to join at least two group workdays. A plot left untended for more than three weeks may be offered to someone on the waiting list. Beginners are welcome: experienced members hold a free planting lesson on the first Saturday in April.",
      "soal": [
        {
          "pertanyaan": "What is NOT covered by the $30 payment?",
          "pilihan": [
            "Water",
            "Use of a plot",
            "Seeds",
            "Shared tools"
          ],
          "jawaban": "C",
          "pembahasan": "Disebutkan bahwa benih tidak termasuk."
        },
        {
          "pertanyaan": "What may happen if a gardener neglects a plot for a month?",
          "pilihan": [
            "The plot may be given to another person",
            "The gardener is assigned two extra workdays",
            "The plot is used for the April planting lesson",
            "The gardener must pay the fee a second time"
          ],
          "jawaban": "A",
          "pembahasan": "Petak yang terbengkalai lebih dari tiga minggu dapat ditawarkan ke daftar tunggu."
        }
      ]
    },
    {
      "id": "r-043",
      "tipe": "daily-life",
      "judul": "Call for Study Participants",
      "penulis": "Claude (AI)",
      "bacaan": "PARTICIPANTS NEEDED: Attention and Background Sound\n\nOur psychology lab is looking for adults aged 18 to 30 with normal hearing. You will complete short memory tasks while listening to different sounds through headphones. The single visit lasts about 45 minutes, and you will receive a $12 gift card. You may stop at any time and will still be paid. People who took part in last fall's pilot version are not eligible, because familiarity with the tasks could affect the results.",
      "soal": [
        {
          "pertanyaan": "Who would be unable to join the study?",
          "pilihan": [
            "A person who has never done memory tasks",
            "A person who is twenty-five years old",
            "A person who can only visit a single time",
            "A person who was in the earlier pilot"
          ],
          "jawaban": "D",
          "pembahasan": "Peserta uji coba musim gugur lalu tidak memenuhi syarat."
        },
        {
          "pertanyaan": "What is indicated about a participant who quits partway?",
          "pilihan": [
            "The person will still receive the gift card",
            "The person will be asked to return later",
            "The person will receive half of the payment",
            "The person will join a future pilot study"
          ],
          "jawaban": "A",
          "pembahasan": "Peserta boleh berhenti kapan saja dan tetap dibayar."
        },
        {
          "pertanyaan": "Why does the notice mention familiarity with the tasks?",
          "pilihan": [
            "To encourage people to practice at home",
            "To show that the tasks are easy to learn",
            "To justify excluding certain volunteers",
            "To explain why the visit is fairly short"
          ],
          "jawaban": "C",
          "pembahasan": "Kalimat itu menjadi alasan peserta uji coba dikecualikan."
        }
      ]
    },
    {
      "id": "r-044",
      "tipe": "daily-life",
      "judul": "Email: Tuition Installment Plan",
      "penulis": "Claude (AI)",
      "bacaan": "From: Office of Student Accounts\nSubject: Spring installment plan\n\nStudents who prefer not to pay spring tuition in one sum may divide it into four monthly payments. Enrollment closes January 15 and requires a $40 setup fee. The plan carries no interest; however, a late installment incurs a $25 charge, and two late installments cancel the arrangement, making the full balance due immediately. Scholarships already posted to your account are subtracted before the installments are calculated. Those still pending are not, although later installments will be adjusted once the funds arrive.",
      "soal": [
        {
          "pertanyaan": "What would cause the plan to be cancelled?",
          "pilihan": [
            "Paying the setup fee in January",
            "Declining to pay any interest",
            "Receiving a scholarship in March",
            "Paying late on two occasions"
          ],
          "jawaban": "D",
          "pembahasan": "Dua cicilan terlambat membatalkan rencana dan seluruh saldo langsung jatuh tempo."
        },
        {
          "pertanyaan": "What can be inferred about a scholarship that has not yet arrived?",
          "pilihan": [
            "It will delay the enrollment deadline until funds arrive",
            "It will not lower the first calculation of payments",
            "It will be lost if the student joins the payment plan",
            "It will be used to cover any late charges on the account"
          ],
          "jawaban": "B",
          "pembahasan": "Beasiswa tertunda tidak dikurangkan di awal; cicilan baru disesuaikan setelah dananya masuk."
        },
        {
          "pertanyaan": "The word \"incurs\" in the email is closest in meaning to",
          "pilihan": [
            "removes",
            "divides",
            "delays",
            "results in"
          ],
          "jawaban": "D",
          "pembahasan": "'Incurs a charge' berarti menimbulkan atau mengakibatkan biaya."
        }
      ]
    },
    {
      "id": "r-045",
      "tipe": "academic-passage",
      "judul": "Sea Otters and the Kelp Forest",
      "penulis": "Claude (AI)",
      "bacaan": "Along the northern Pacific coast, underwater forests of giant seaweed called kelp provide food and shelter for fish, snails, and many other animals. The health of these forests often depends on a much smaller creature than one might expect: the sea otter.\n\nSea urchins, small spiny animals that live on the seafloor, feed on kelp. When their numbers grow unchecked, they can chew through the base of the plants and leave behind bare rock. Otters eat large quantities of urchins. Because an otter has no thick layer of fat to keep it warm, it must consume about a quarter of its body weight in food every day. Where otters are plentiful, urchins tend to be few and hide in cracks, and kelp flourishes.\n\nHistory shows what happens when the predator disappears. Hunting for the fur trade had nearly wiped out sea otters by the early twentieth century, and in many areas urchins multiplied and kelp declined. After otters received legal protection and returned to some coasts, the forests often recovered.\n\nEcologists call such an animal a keystone species. The term refers to a species whose effect on its environment is far greater than its numbers alone would suggest.",
      "soal": [
        {
          "pertanyaan": "What is the passage mainly about?",
          "pilihan": [
            "Which animals use kelp as their main food source",
            "How one predator helps maintain kelp forests",
            "Why the fur trade came to an end in the Pacific",
            "How sea urchins protect themselves from enemies"
          ],
          "jawaban": "B",
          "pembahasan": "Bacaan menjelaskan peran berang-berang laut dalam menjaga hutan kelp."
        },
        {
          "pertanyaan": "Why does an otter need to eat so much?",
          "pilihan": [
            "It must store food for the winter months",
            "It spends most of the day escaping hunters",
            "Urchins provide it with almost no energy",
            "It lacks a thick layer of fat for warmth"
          ],
          "jawaban": "D",
          "pembahasan": "Tanpa lapisan lemak tebal, berang-berang harus makan banyak agar tetap hangat."
        },
        {
          "pertanyaan": "The word \"unchecked\" in paragraph 2 is closest in meaning to",
          "pilihan": [
            "unprotected",
            "uncontrolled",
            "untested",
            "unnoticed"
          ],
          "jawaban": "B",
          "pembahasan": "'Grow unchecked' berarti bertambah tanpa kendali."
        },
        {
          "pertanyaan": "What happened in many areas after otters were nearly wiped out?",
          "pilihan": [
            "Kelp spread onto areas of previously bare rock",
            "Fish moved in and began eating the urchins",
            "Urchins increased and kelp became scarcer",
            "Urchins hid in cracks and stopped feeding"
          ],
          "jawaban": "C",
          "pembahasan": "Paragraf 3: bulu babi berlipat ganda dan kelp berkurang."
        },
        {
          "pertanyaan": "According to the passage, what makes a species a keystone species?",
          "pilihan": [
            "Its population is greater than that of its prey",
            "It was once hunted and is now legally protected",
            "Its influence is large relative to its numbers",
            "It is the largest animal living in its habitat"
          ],
          "jawaban": "C",
          "pembahasan": "Paragraf terakhir: dampaknya jauh lebih besar daripada jumlahnya."
        }
      ]
    },
    {
      "id": "r-046",
      "tipe": "academic-passage",
      "judul": "Washing Hands in a Vienna Hospital",
      "penulis": "Claude (AI)",
      "bacaan": "In the 1840s, a large hospital in Vienna had two maternity clinics. In one, medical students and doctors delivered babies; in the other, midwives did. Far more mothers died of a disease called childbed fever in the first clinic than in the second. The difference was so well known that some women begged to be admitted to the midwives' side.\n\nA young doctor named Ignaz Semmelweis set out to explain the gap. He considered crowding and even the position in which women gave birth, but none of these accounted for it. Then a colleague died after being cut with a knife during an autopsy, and his illness resembled childbed fever. Semmelweis realized that doctors often went directly from examining dead bodies to examining mothers. Midwives performed no autopsies.\n\nIn 1847 he required staff to wash their hands in a chlorine solution. Deaths in the first clinic fell dramatically. Nevertheless, many physicians rejected his conclusion. The germ theory of disease had not yet been established, so he could not say exactly what was being carried on the doctors' hands. Some also disliked the suggestion that they themselves were harming patients. His ideas gained wide acceptance only after his death.",
      "soal": [
        {
          "pertanyaan": "Why did some women ask to be placed in the second clinic?",
          "pilihan": [
            "Fewer mothers there were dying of fever",
            "Its doctors had more years of training",
            "Its rooms allowed a preferred birth position",
            "It was less expensive than the first one"
          ],
          "jawaban": "A",
          "pembahasan": "Klinik bidan diketahui memiliki angka kematian jauh lebih rendah."
        },
        {
          "pertanyaan": "What led Semmelweis to his explanation?",
          "pilihan": [
            "A colleague's illness after an autopsy injury",
            "An experiment on several different soaps",
            "A report written by the midwives themselves",
            "A study of how crowded the two clinics were"
          ],
          "jawaban": "A",
          "pembahasan": "Penyakit rekannya setelah terluka saat autopsi mirip demam nifas."
        },
        {
          "pertanyaan": "The phrase \"accounted for\" in paragraph 2 is closest in meaning to",
          "pilihan": [
            "caused by",
            "counted",
            "reduced",
            "explained"
          ],
          "jawaban": "D",
          "pembahasan": "'Accounted for it' berarti menjelaskan perbedaan tersebut."
        },
        {
          "pertanyaan": "Which is mentioned as a reason doctors rejected the idea?",
          "pilihan": [
            "They disliked being seen as a source of harm",
            "They believed chlorine was poisonous to mothers",
            "They had found that death rates did not change",
            "They thought midwives washed even less often"
          ],
          "jawaban": "A",
          "pembahasan": "Sebagian dokter tidak suka dianggap membahayakan pasien sendiri."
        },
        {
          "pertanyaan": "What can be inferred about germ theory?",
          "pilihan": [
            "It was developed by Semmelweis in that hospital",
            "It was the reason autopsies were first performed",
            "It had been disproved shortly before 1847",
            "It could have helped support Semmelweis's claim"
          ],
          "jawaban": "D",
          "pembahasan": "Karena teori kuman belum mapan, ia tak bisa menjelaskan apa yang terbawa di tangan."
        }
      ]
    },
    {
      "id": "r-047",
      "tipe": "academic-passage",
      "judul": "When Towns Kept Their Own Time",
      "penulis": "Claude (AI)",
      "bacaan": "For most of history, people set their clocks by the Sun. Noon was the moment when the Sun stood highest, and because Earth rotates from west to east, that moment arrives earlier in eastern places than in western ones. Two towns separated by a hundred kilometers could therefore differ by several minutes. As long as travel was slow, the discrepancy hardly mattered. A traveler on horseback would never notice it.\n\nRailways changed the situation. Trains covered such distances quickly, and a timetable was confusing if every station followed its own clock. Passengers missed connections, and on lines with a single track, disagreement about the time raised the risk of collisions. British railway companies began adopting London time in the 1840s. The electric telegraph made this practical, since a time signal could be sent along the line almost instantly.\n\nNorth American railroads faced a harder problem because their territory stretched across a vast range of longitude. A single time would have put clocks badly out of step with daylight in many places. In 1883, the railroads instead introduced a system of zones, within which all clocks agreed and between which they differed by one hour. Governments later wrote similar arrangements into law.",
      "soal": [
        {
          "pertanyaan": "What is the passage mainly about?",
          "pilihan": [
            "Why Earth's rotation makes days unequal",
            "Why shared time systems replaced local time",
            "How the telegraph was invented for railways",
            "How train travel became safer and cheaper"
          ],
          "jawaban": "B",
          "pembahasan": "Bacaan menjelaskan peralihan dari waktu lokal ke waktu bersama karena kereta api."
        },
        {
          "pertanyaan": "According to paragraph 1, why did local time differences rarely cause trouble?",
          "pilihan": [
            "People traveled too slowly to be affected",
            "Few people lived more than a town apart",
            "Clocks of that period could not show minutes",
            "Most towns agreed to follow a capital city"
          ],
          "jawaban": "A",
          "pembahasan": "Selama perjalanan lambat, selisih beberapa menit tidak terasa."
        },
        {
          "pertanyaan": "The word \"discrepancy\" in paragraph 1 is closest in meaning to",
          "pilihan": [
            "difference",
            "direction",
            "distance",
            "delay"
          ],
          "jawaban": "A",
          "pembahasan": "'Discrepancy' merujuk pada selisih waktu yang baru disebutkan."
        },
        {
          "pertanyaan": "Why does the author mention the electric telegraph?",
          "pilihan": [
            "To give an example of a cause of train collisions",
            "To contrast British trains with American ones",
            "To explain how passengers bought their tickets",
            "To show what allowed stations to share a time"
          ],
          "jawaban": "D",
          "pembahasan": "Telegraf memungkinkan sinyal waktu dikirim hampir seketika ke sepanjang jalur."
        },
        {
          "pertanyaan": "Why did North American railroads not adopt a single time?",
          "pilihan": [
            "It would have clashed with daylight in many areas",
            "Telegraph lines did not reach across the continent",
            "Their trains were too slow to require one",
            "Governments had already passed laws forbidding it"
          ],
          "jawaban": "A",
          "pembahasan": "Satu waktu akan membuat jam sangat tidak sesuai dengan siang hari di banyak tempat."
        }
      ]
    },
    {
      "id": "r-048",
      "tipe": "academic-passage",
      "judul": "The Puzzle of Moving Continents",
      "penulis": "Claude (AI)",
      "bacaan": "Looking at a world map, one may notice that the eastern coast of South America seems to fit against the western coast of Africa. In 1912 the German scientist Alfred Wegener argued that this was no accident. He proposed that the continents had once been joined in a single landmass and had since drifted apart.\n\nWegener gathered several kinds of evidence. Fossils of the same land reptiles appeared on continents now separated by wide oceans. Rock formations on one side of the Atlantic matched those on the other. In addition, some regions that are now tropical bore scratches left by ancient glaciers.\n\nMost geologists were nevertheless unconvinced. The main weakness was that Wegener could not identify a force capable of moving entire continents. The mechanisms he suggested were shown to be far too weak, and critics proposed that vanished land bridges could explain the fossils.\n\nOpinion shifted in the 1950s and 1960s, when surveys of the ocean floor revealed long underwater mountain ridges. New crust forms at these ridges and spreads outward, carrying older crust away from them. This discovery became central to the theory of plate tectonics, in which the continents ride on large moving plates. Wegener, who died in 1930, was right that continents move, although not about how.",
      "soal": [
        {
          "pertanyaan": "Which of the following is NOT mentioned as Wegener's evidence?",
          "pilihan": [
            "Similar rocks on two sides of an ocean",
            "Ridges found on the ocean floor",
            "Matching fossils on separate continents",
            "Marks of glaciers in warm regions"
          ],
          "jawaban": "B",
          "pembahasan": "Punggung samudra ditemukan kemudian, pada 1950-an dan 1960-an."
        },
        {
          "pertanyaan": "Why were most geologists unconvinced at first?",
          "pilihan": [
            "Wegener had collected only one kind of evidence",
            "No adequate cause of the movement was known",
            "The two coastlines did not appear to fit at all",
            "The fossils were later found to be fakes"
          ],
          "jawaban": "B",
          "pembahasan": "Kelemahan utamanya: tidak ada gaya yang cukup kuat untuk menggerakkan benua."
        },
        {
          "pertanyaan": "Why does the author mention land bridges?",
          "pilihan": [
            "To describe how reptiles reach islands today",
            "To explain how underwater ridges first formed",
            "To present a rival explanation for the fossils",
            "To support the idea that continents have drifted"
          ],
          "jawaban": "C",
          "pembahasan": "Para pengkritik memakai jembatan darat untuk menjelaskan fosil tanpa pergeseran benua."
        },
        {
          "pertanyaan": "What happens at underwater mountain ridges, according to the passage?",
          "pilihan": [
            "Old crust is pushed up to form continents",
            "Plates stop moving and join into one mass",
            "New crust is created and moves outward",
            "Glaciers scratch the surface of the rocks"
          ],
          "jawaban": "C",
          "pembahasan": "Kerak baru terbentuk di punggung samudra lalu menyebar ke luar."
        },
        {
          "pertanyaan": "What does the last sentence suggest about Wegener?",
          "pilihan": [
            "His main claim was sound but his mechanism was not",
            "He changed his theory after the ocean surveys",
            "He rejected the idea that plates could be moving",
            "His work was accepted widely during his lifetime"
          ],
          "jawaban": "A",
          "pembahasan": "Ia benar bahwa benua bergerak, tetapi salah soal caranya."
        }
      ]
    },
    {
      "id": "r-049",
      "tipe": "academic-passage",
      "judul": "Seeds That Wait",
      "penulis": "Claude (AI)",
      "bacaan": "A seed that sprouts as soon as it leaves its parent may seem successful, but in many environments it would be doomed. A plant that germinates in late autumn, for instance, might be killed by frost within weeks. Many species therefore produce dormant seeds, which do not germinate even when given water and suitable warmth until certain conditions have been met.\n\nThe requirements vary with habitat. Seeds of numerous temperate plants must experience a long period of cold and moisture, which in nature signals that winter has passed. Some seeds have coats so hard that water cannot enter until the surface is scratched, weathered, or passed through an animal's digestive system. In certain fire-prone regions, heat cracks the coat, or chemicals in smoke trigger growth, so that seedlings appear when competing vegetation has been cleared.\n\nDormancy also spreads risk. Among some desert annuals, only a portion of the seeds germinates in any given year, even a rainy one. The rest remain in the soil. If a drought kills the young plants before they reproduce, the population is not lost, because a reserve survives. This strategy has a cost, since seeds left in the ground may be eaten or decay, but in unpredictable climates the insurance is evidently worth the price.",
      "soal": [
        {
          "pertanyaan": "What is the main idea of the passage?",
          "pilihan": [
            "Animals are essential for every seed to grow",
            "Dormancy helps seeds sprout at favorable times",
            "Seeds need more water than adult plants do",
            "Fire is the chief threat to seeds in dry regions"
          ],
          "jawaban": "B",
          "pembahasan": "Seluruh bacaan menjelaskan manfaat dormansi agar tunas muncul pada waktu yang tepat."
        },
        {
          "pertanyaan": "Why do some seeds require a long cold, moist period?",
          "pilihan": [
            "It indicates that winter is already over",
            "It softens the soil so roots can spread",
            "It removes chemicals left behind by smoke",
            "It protects the seeds from being eaten"
          ],
          "jawaban": "A",
          "pembahasan": "Di alam, periode dingin dan lembap menandakan musim dingin sudah lewat."
        },
        {
          "pertanyaan": "Which is NOT mentioned as a way a hard seed coat is affected?",
          "pilihan": [
            "Being scratched on its surface",
            "Being worn down by weathering",
            "Being crushed under a falling tree",
            "Being dissolved by heavy rainfall"
          ],
          "jawaban": "D",
          "pembahasan": "Pelarutan oleh hujan lebat tidak disebut."
        },
        {
          "pertanyaan": "Why does the author mention desert annuals?",
          "pilihan": [
            "To compare them with plants that resist fire",
            "To argue that drought rarely harms seedlings",
            "To illustrate how dormancy reduces risk",
            "To show that rain always ends dormancy"
          ],
          "jawaban": "C",
          "pembahasan": "Contoh itu menunjukkan bagaimana dormansi menyebarkan risiko."
        },
        {
          "pertanyaan": "The word \"reserve\" in paragraph 3 is closest in meaning to",
          "pilihan": [
            "quiet manner",
            "protected park",
            "backup supply",
            "advance booking"
          ],
          "jawaban": "C",
          "pembahasan": "'Reserve' di sini berarti cadangan benih di tanah."
        }
      ]
    },
    {
      "id": "r-050",
      "tipe": "academic-passage",
      "judul": "The Logic of Comparative Advantage",
      "penulis": "Claude (AI)",
      "bacaan": "It seems natural to suppose that a country that makes everything more efficiently than its neighbor gains nothing by trading. Early in the nineteenth century, the economist David Ricardo showed why this intuition is mistaken.\n\nSuppose that in a day a worker in the first country can make either six chairs or six lamps, while a worker in the second can make either one chair or three lamps. The first country is better at both tasks. The relevant question, however, is what each must give up. In the first country, producing one more lamp means sacrificing one chair. In the second, it means sacrificing only a third of a chair. The second country thus has a comparative advantage in lamps, despite being less productive overall.\n\nIf each country shifts toward the good it can produce at a lower sacrifice and then trades at a rate between the two costs, both can end up with more than they could have made alone.\n\nThe conclusion should not be overstated. It concerns gains to countries as a whole and does not imply that every person benefits. Workers in a shrinking industry may suffer lasting losses, especially if their skills do not transfer. Whether the winners compensate them is a matter of policy, not arithmetic.",
      "soal": [
        {
          "pertanyaan": "What is the passage mainly concerned with?",
          "pilihan": [
            "Why some countries should stop making furniture",
            "How governments set the prices of traded goods",
            "How Ricardo measured the output of early factories",
            "Why trade can benefit even a more efficient country"
          ],
          "jawaban": "D",
          "pembahasan": "Bacaan menjelaskan keunggulan komparatif: negara yang unggul di segala hal tetap bisa untung dari dagang."
        },
        {
          "pertanyaan": "In the example, what does the second country give up to make one lamp?",
          "pilihan": [
            "One whole chair",
            "Three chairs",
            "One third of a chair",
            "Six chairs"
          ],
          "jawaban": "C",
          "pembahasan": "Di negara kedua, satu lampu mengorbankan sepertiga kursi."
        },
        {
          "pertanyaan": "The word \"intuition\" in paragraph 1 is closest in meaning to",
          "pilihan": [
            "instinctive belief",
            "official policy",
            "careful proof",
            "hidden motive"
          ],
          "jawaban": "A",
          "pembahasan": "'Intuition' merujuk pada anggapan spontan di kalimat pertama."
        },
        {
          "pertanyaan": "What can be inferred about the first country in the example?",
          "pilihan": [
            "It would tend to shift toward making chairs",
            "It would gain nothing by trading for lamps",
            "It would stop producing goods of any kind",
            "It has a comparative advantage in both goods"
          ],
          "jawaban": "A",
          "pembahasan": "Biaya lampu lebih tinggi di negara pertama, jadi keunggulan komparatifnya ada pada kursi."
        },
        {
          "pertanyaan": "Why does the author mention workers in a shrinking industry?",
          "pilihan": [
            "To prove that Ricardo's arithmetic contains an error",
            "To explain why some skills are easy to transfer",
            "To argue that countries should avoid trade entirely",
            "To show that national gains may not reach everyone"
          ],
          "jawaban": "D",
          "pembahasan": "Paragraf terakhir membatasi kesimpulan: keuntungan negara tidak berarti semua orang untung."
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
      aksen: "North American (en-US)",
      soal: [
        {
          audio: "audio/l-001-0.mp3",
          ucapan: "Haven't you handed in your lab report yet?",
          pilihan: ["The lab is on the third floor.", "No, I haven't met him.", "Yes, it was a very long report card.", "I'm going to submit it this afternoon."],
          jawaban: "D",
          pembahasan: "Pertanyaan tentang laporan yang belum dikumpulkan; jawabannya rencana mengumpulkan."
        },
        {
          audio: "audio/l-001-1.mp3",
          ucapan: "Would you mind if I borrowed your notes from Monday?",
          pilihan: ["Not at all. I'll send you a photo.", "Monday is usually busy.", "I borrowed it from the library.", "Yes, I mind the gap."],
          jawaban: "A",
          pembahasan: "\"Not at all\" berarti tidak keberatan."
        },
        {
          audio: "audio/l-001-2.mp3",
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
      aksen: "North American (en-US)",
      audio: "audio/l-002.mp3",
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
          pilihan: ["A laptop charger", "Coffee", "A textbook", "Survey results"],
          jawaban: "D",
          pembahasan: "Ia akan membawa hasil survei untuk dibuat grafik."
        }
      ]
    },
    {
      id: "l-003",
      tipe: "announcement",
      judul: "Gym Maintenance",
      penulis: "Template",
      aksen: "North American (en-US)",
      audio: "audio/l-003.mp3",
      transkrip: `Attention, students. The main gym will be closed next Monday and Tuesday while the floor is repaired. During this time, fitness classes will be held in the student center ballroom. The swimming pool will stay open as usual. Please check the recreation website for the updated class schedule.`,
      soal: [
        {
          pertanyaan: "Where will fitness classes take place?",
          pilihan: ["In the student center ballroom", "Beside the pool", "In the main gym", "Online"],
          jawaban: "A",
          pembahasan: "Kelas dipindahkan ke ballroom student center."
        },
        {
          pertanyaan: "What are students asked to do?",
          pilihan: ["Avoid the pool", "Register again", "Check the website for the schedule", "Help repair the floor"],
          jawaban: "C",
          pembahasan: "Mahasiswa diminta mengecek jadwal terbaru di website rekreasi."
        }
      ]
    },
    {
      id: "l-004",
      tipe: "academic-talk",
      judul: "Why Octopuses Change Color",
      penulis: "Template",
      aksen: "North American (en-US)",
      audio: "audio/l-004.mp3",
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
          pilihan: ["The octopus stops moving", "The sac disappears", "The sac shrinks to a dot", "The color becomes visible"],
          jawaban: "D",
          pembahasan: "Kantong pigmen meregang sehingga warnanya terlihat."
        },
        {
          pertanyaan: "Why can the change happen so quickly?",
          pilihan: ["Nerves control the muscles directly", "Light activates the pigment", "The sacs are very large", "Hormones move fast"],
          jawaban: "A",
          pembahasan: "Otot dikendalikan langsung oleh saraf."
        },
        {
          pertanyaan: "What does the speaker find puzzling?",
          pilihan: ["Octopuses avoid each other", "The change is slow", "Most octopuses appear color blind", "Only some have pigment"],
          jawaban: "C",
          pembahasan: "Gurita tampaknya buta warna, padahal mahir menyamar."
        }
      ]
    },

    {
      id: "l-005",
      tipe: "choose-response",
      judul: "More Campus Exchanges",
      penulis: "Claude",
      aksen: "North American (en-US)",
      soal: [
        {
          audio: "audio/l-005-0.mp3",
          ucapan: "Why don't we grab some lunch after class?",
          pilihan: ["The class was about lunch.", "I'd love to, but I have a meeting at noon.", "I grabbed the wrong bag.", "It's after the library."],
          jawaban: "B",
          pembahasan: "Ajakan makan siang; respons wajar adalah menerima atau menolak dengan alasan."
        },
        {
          audio: "audio/l-005-1.mp3",
          ucapan: "Do you know when the registration deadline is?",
          pilihan: ["No, I don't know him.", "I registered my bicycle.", "The line was very long.", "I think it's this Friday."],
          jawaban: "D",
          pembahasan: "Pertanyaan \"when\" dijawab dengan waktu."
        },
        {
          audio: "audio/l-005-2.mp3",
          ucapan: "I can't get the printer on the second floor to work.",
          pilihan: ["Have you tried the one near the front desk?", "The print is too small to read.", "I work on the second floor.", "Yes, it's a great job."],
          jawaban: "A",
          pembahasan: "Keluhan tentang printer; menawarkan alternatif."
        },
        {
          audio: "audio/l-005-3.mp3",
          ucapan: "You've finished the reading already, haven't you?",
          pilihan: ["I'm reading the map.", "The book is red.", "Actually, I'm only halfway through.", "She finished first in the race."],
          jawaban: "C",
          pembahasan: "Jawaban meluruskan dugaan: baru setengah jalan."
        },
        {
          audio: "audio/l-005-4.mp3",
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
      aksen: "North American (en-US)",
      audio: "audio/l-006.mp3",
      transkrip: `Man: Excuse me, I need to change my biology lab section. Mine is on Tuesday afternoons, but I just got a tutoring job at that time.
Woman: Let me check. The Thursday morning section is full, but there's one seat left on Friday at ten.
Man: Friday at ten works. Do I need my professor's signature?
Woman: Not this week. You can switch online yourself, but do it today, before someone else takes the seat.`,
      soal: [
        {
          pertanyaan: "Why does the man want to change his lab section?",
          pilihan: ["He failed the course", "The lab was canceled", "He dislikes the professor", "He got a job at the same time"],
          jawaban: "D",
          pembahasan: "Ia mendapat pekerjaan tutor pada jam lab hari Selasa."
        },
        {
          pertanyaan: "What does the woman advise the man to do?",
          pilihan: ["Switch online today", "Wait until next week", "Attend the Thursday section", "Get a signature first"],
          jawaban: "A",
          pembahasan: "Ia disarankan pindah secara online hari ini sebelum kursinya diambil orang."
        }
      ]
    },
    {
      id: "l-007",
      tipe: "announcement",
      judul: "Campus Shuttle Change",
      penulis: "Claude",
      aksen: "North American (en-US)",
      audio: "audio/l-007.mp3",
      transkrip: `Attention, riders. Starting this Monday, the campus shuttle will no longer stop in front of the science building because of road work. Please use the temporary stop beside the parking garage instead. Buses will run every fifteen minutes rather than every ten, so give yourself a little extra time. We expect the regular route to return at the end of the month.`,
      soal: [
        {
          pertanyaan: "Why is the shuttle stop changing?",
          pilihan: ["A new building opening", "A shortage of drivers", "Road work", "Low ridership"],
          jawaban: "C",
          pembahasan: "Halte dipindahkan karena ada pekerjaan jalan."
        },
        {
          pertanyaan: "What are riders advised to do?",
          pilihan: ["Walk to the science building", "Allow extra time", "Buy a new pass", "Park in the garage"],
          jawaban: "B",
          pembahasan: "Bus datang lebih jarang, jadi penumpang diminta menyediakan waktu tambahan."
        }
      ]
    },
    {
      id: "l-008",
      tipe: "academic-talk",
      judul: "The Dance of the Honeybee",
      penulis: "Claude",
      aksen: "North American (en-US)",
      audio: "audio/l-008.mp3",
      transkrip: `Today we'll look at how honeybees share directions. When a worker finds a good patch of flowers, she returns to the hive and performs what's called a waggle dance. She moves in a straight line while shaking her body, circles back, and repeats it. The angle of that straight line, measured from vertical on the comb, matches the angle between the flowers and the sun. And the longer the waggle lasts, the farther away the food is. What impresses me is that the dancer adjusts the angle as the sun moves across the sky.`,
      soal: [
        {
          pertanyaan: "What is the talk mainly about?",
          pilihan: ["How bees build a comb", "How queen bees are chosen", "Why flowers depend on the sun", "How bees tell others where food is"],
          jawaban: "D",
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
          pilihan: ["The food is sweeter", "More bees are needed", "The food is farther away", "The hive is in danger"],
          jawaban: "C",
          pembahasan: "Makin lama goyangannya, makin jauh makanannya."
        },
        {
          pertanyaan: "What impresses the speaker?",
          pilihan: ["Bees can fly at night", "The dancer corrects for the sun's movement", "The dance is silent", "Every bee finds the same flower"],
          jawaban: "B",
          pembahasan: "Penari menyesuaikan sudut seiring pergerakan matahari."
        }
      ]
    },
    {
      id: "l-009",
      tipe: "academic-talk",
      judul: "Why Ice Floats",
      penulis: "Claude",
      aksen: "North American (en-US)",
      audio: "audio/l-009.mp3",
      transkrip: `Let's talk about something you see every day but may not think about. Ice floats. For most substances, the solid form is denser than the liquid, so it sinks. Water is unusual. When it freezes, its molecules lock into an open, six-sided arrangement that holds them farther apart than in the liquid. The same mass takes up more space, so ice is less dense. This matters a great deal for living things. A frozen layer on top of a lake slows heat loss from the water below, which helps fish survive the winter.`,
      soal: [
        {
          pertanyaan: "What is the main purpose of the talk?",
          pilihan: ["To show how to freeze water quickly", "To compare kinds of fish", "To describe how lakes are formed", "To explain why ice floats and why that matters"],
          jawaban: "D",
          pembahasan: "Pembicara menjelaskan penyebab es mengapung dan dampaknya bagi makhluk hidup."
        },
        {
          pertanyaan: "How do most substances behave when they become solid?",
          pilihan: ["They become denser and sink", "They float on their liquid", "They become less dense", "They keep the same density"],
          jawaban: "A",
          pembahasan: "Umumnya bentuk padat lebih rapat daripada cairnya sehingga tenggelam."
        },
        {
          pertanyaan: "Why is ice less dense than liquid water?",
          pilihan: ["It contains a lot of salt", "Its molecules lose mass", "Its molecules are held farther apart", "It is always full of air bubbles"],
          jawaban: "C",
          pembahasan: "Susunan segi enam yang terbuka membuat jarak antarmolekul lebih besar."
        },
        {
          pertanyaan: "How does a layer of ice help fish?",
          pilihan: ["It provides them with food", "It slows the loss of heat from the water below", "It adds oxygen to the water", "It lets more sunlight in"],
          jawaban: "B",
          pembahasan: "Lapisan es memperlambat hilangnya panas dari air di bawahnya."
        }
      ]
    },

    {
      id: "l-010",
      tipe: "choose-response",
      judul: "Academic & Office Hours Exchanges",
      penulis: "TOEFL Bareng",
      aksen: "North American (en-US)",
      soal: [
        {
          audio: "audio/l-010-0.mp3",
          ucapan: "I didn't think Professor Patel's midterm was going to focus so heavily on the assigned readings.",
          pilihan: ["The midterm is scheduled for next Tuesday.", "I haven't returned her textbook to the bookstore yet.", "She teaches in the building across from the lawn.", "She mentioned last week that the textbook would be fair game."],
          jawaban: "D",
          pembahasan: "Respons C menanggapi keluhan soal ujian secara relevan dengan menyebut pernyataan dosen tentang materi buku teks."
        },
        {
          audio: "audio/l-010-1.mp3",
          ucapan: "Do you happen to have a spare minute to look over my thesis statement before I submit it?",
          pilihan: ["Sure, pull up a chair and let me read it through.", "I submitted my application last semester.", "The statement was signed by the committee chair.", "No, I left my watch in the locker room."],
          jawaban: "A",
          pembahasan: "Permintaan sopan meminta bantuan memeriksa tesis; respons wajar adalah menyetujui dengan 'Sure, pull up a chair...'."
        },
        {
          audio: "audio/l-010-2.mp3",
          ucapan: "I'm thinking of dropping my statistics elective so I can pick up extra hours at the clinic.",
          pilihan: ["The clinic closes at six on Fridays.", "Statistics is usually held on the fourth floor.", "Isn't that course a prerequisite for your research seminar?", "I dropped my notebook in the hallway."],
          jawaban: "C",
          pembahasan: "Respons mengingatkan konsekuensi akademik yang relevan sebelum mahasiswa membatalkan mata kuliah."
        },
        {
          audio: "audio/l-010-3.mp3",
          ucapan: "Didn't the IT desk say the wireless network would be back up by noon?",
          pilihan: ["I wired the speakers directly to the monitor.", "They sent an update saying the maintenance got pushed back an hour.", "Noon is when the cafeteria gets crowded.", "I backed up all my essays onto a flash drive."],
          jawaban: "B",
          pembahasan: "Menjawab pertanyaan tentang status jaringan Wi-Fi dengan informasi pembaruan jadwal perbaikan."
        },
        {
          audio: "audio/l-010-4.mp3",
          ucapan: "You're not planning to pull an all-nighter for tomorrow's presentation, are you?",
          pilihan: ["The night sky looked unusually clear.", "I parked my bicycle under the awning.", "No, I haven't planned my summer trip yet.", "I'll probably wrap up around eleven and get some decent rest."],
          jawaban: "D",
          pembahasan: "Pertanyaan tag tentang begadang semalaman; respons menjelaskan rencana selesai jam 11 dan tidur cukup."
        }
      ]
    },
    {
      id: "l-011",
      tipe: "choose-response",
      judul: "Library, Housing & Workplace Scenarios",
      penulis: "TOEFL Bareng",
      aksen: "North American (en-US)",
      soal: [
        {
          audio: "audio/l-011-0.mp3",
          ucapan: "I'm afraid the reserve copy of that journal is checked out until five o'clock.",
          pilihan: ["Could I put my name on the hold list and grab it after dinner?", "Wait, I thought the journal was printed in blue ink.", "I checked my email right before leaving the dorm.", "The reserve bank is located downtown."],
          jawaban: "A",
          pembahasan: "Tindak lanjut yang logis saat buku sedang dipinjam adalah meminta masuk daftar tunggu (hold list)."
        },
        {
          audio: "audio/l-011-1.mp3",
          ucapan: "Our team still hasn't heard back from the catering company about Friday's symposium.",
          pilihan: ["The symposium is about renewable battery design.", "I heard the music from the courtyard.", "You should probably give them a call this afternoon to confirm.", "Yes, our team won the debate last month."],
          jawaban: "C",
          pembahasan: "Menawarkan langkah praktis untuk menindaklanjuti konfirmasi katering."
        },
        {
          audio: "audio/l-011-2.mp3",
          ucapan: "Should we reserve the larger auditorium, or will Seminar Room B be enough?",
          pilihan: ["B is the second letter of the alphabet.", "Wait—over seventy students have already RSVP'd, so we'll need the auditorium.", "The seminar begins promptly at ten.", "Yes, I reserved two seats on the train."],
          jawaban: "B",
          pembahasan: "Menjawab pilihan ruang berdasarkan jumlah peserta yang sudah konfirmasi hadir."
        },
        {
          audio: "audio/l-011-3.mp3",
          ucapan: "Thanks for covering my front-desk shift on such short notice.",
          pilihan: ["The front desk is near the elevators.", "I didn't notice the poster on the door.", "You should cover your textbook before it rains.", "No problem—just let me know if you can trade next Thursday."],
          jawaban: "D",
          pembahasan: "Tanggapan alami terhadap ucapan terima kasih karena menggantikan shift."
        },
        {
          audio: "audio/l-011-4.mp3",
          ucapan: "Are we still supposed to print hard copies of our lab reports?",
          pilihan: ["No, the instructor switched to digital uploads on the portal this term.", "The lab coat is hanging behind the door.", "Yes, hard work usually pays off.", "I printed twenty pages for my aunt."],
          jawaban: "A",
          pembahasan: "Mengklarifikasi aturan terbaru pengumpulan laporan praktikum."
        }
      ]
    },
    {
      id: "l-012",
      tipe: "conversation",
      judul: "Narrowing Down a History Paper Topic",
      penulis: "TOEFL Bareng",
      aksen: "North American (en-US)",
      audio: "audio/l-012.mp3",
      transkrip: `Woman: Hi, Professor Miller. Do you have a few minutes to talk about the final research paper?
Man: Of course, come on in. How is your outline coming along?
Woman: Well, I'm a little stuck. I wanted to write about the history of urban public parks in the nineteenth century, but every book I pull feels way too broad.
Man: That's actually a common trap for a twelve-page paper. If you try to cover parks across both Europe and North America, you'll only end up skimming the surface. What drew you to the topic in the first place?
Woman: I was fascinated by how city planners argued that green spaces would improve public health and ease tension between social classes.
Man: Now there's a focused angle. Why not compare just two cities—say, one industrial town that added parks early and one that delayed? And check the archive on the third floor; they have digitized newspapers from the 1880s with actual letters from residents.
Woman: Letters from residents would make the analysis way richer! Thanks, I'll head up there this afternoon.`,
      soal: [
        {
          pertanyaan: "Why did the student visit Professor Miller?",
          pilihan: ["To ask for an extension on the final exam", "To report that the archive website was broken", "To get help narrowing the scope of her research paper", "To request permission to skip the peer review"],
          jawaban: "C",
          pembahasan: "Mahasiswi merasa topiknya terlalu luas (too broad) dan meminta arahan untuk mempersempit fokus."
        },
        {
          pertanyaan: "What does Professor Miller warn against?",
          pilihan: ["Relying on digitized newspaper archives", "Trying to cover too many regions in a short paper", "Writing about public health instead of architecture", "Comparing two industrial cities from the same decade"],
          jawaban: "B",
          pembahasan: "Jika mencakup Eropa sekaligus Amerika Utara dalam 12 halaman, pembahasan akan terlalu dangkal (skimming the surface)."
        },
        {
          pertanyaan: "What will the student probably do next?",
          pilihan: ["Switch her topic to modern housing policy", "Submit her rough outline without primary sources", "Interview city planners about current parks", "Search the third-floor archive for historical resident letters"],
          jawaban: "D",
          pembahasan: "Di akhir dialog, ia mengatakan akan langsung menuju arsip lantai tiga sore itu."
        }
      ]
    },
    {
      id: "l-013",
      tipe: "conversation",
      judul: "Clarifying a Missing Course Credit",
      penulis: "TOEFL Bareng",
      aksen: "North American (en-US)",
      audio: "audio/l-013.mp3",
      transkrip: `Man: Excuse me, I noticed on my degree audit that my environmental policy class from last spring isn't counting toward my major requirements.
Woman: Let me pull up your record. Hmm... I see it listed under general electives instead. Did you transfer that course from another university?
Man: No, I took it right here, but it was cross-listed under both political science and environmental studies. I registered through the political science code.
Woman: Oh, that explains it. The automated system only flags the environmental studies prefix for your major checklist. It's a quick fix, though—I can submit a substitution note manually, provided your advisor signs off on the course syllabus.
Man: Great, I still have the syllabus saved on my laptop. Should I email it to her today?
Woman: Yes, and once she replies with approval, forward that email to our office. You should see the audit update within three to five business days.`,
      soal: [
        {
          pertanyaan: "Why didn't the environmental policy course count toward the man's major?",
          pilihan: ["He enrolled under a different department's course code", "He transferred it from an unaccredited school", "He earned a grade below the major threshold", "He dropped the lab component halfway through spring"],
          jawaban: "A",
          pembahasan: "Kelas itu terdaftar lintas-jurusan (cross-listed), dan sistem otomatis hanya mengenali kode studi lingkungan."
        },
        {
          pertanyaan: "What is required before the registrar's office updates the degree audit?",
          pilihan: ["Retaking the final examination in political science", "A signature from the university president", "Approval from the student's academic advisor", "Paying a manual registration fee"],
          jawaban: "C",
          pembahasan: "Petugas dapat memproses catatan substitusi secara manual asalkan advisor menyetujui silabus."
        },
        {
          pertanyaan: "What can be inferred about the man's situation?",
          pilihan: ["His graduation will be delayed by a full semester", "He will not need to take an extra replacement course", "He must print a physical copy of the syllabus", "The office refuses to recognize cross-listed courses"],
          jawaban: "B",
          pembahasan: "Ini hanya masalah sistem otomatis (quick fix), sehingga ia tidak perlu mengulang atau mengambil kelas pengganti."
        }
      ]
    },
    {
      id: "l-014",
      tipe: "conversation",
      judul: "Preparing for a Campus Media Interview",
      penulis: "TOEFL Bareng",
      aksen: "North American (en-US)",
      audio: "audio/l-014.mp3",
      transkrip: `Woman: Hey, Ben—quick question about the student radio interview tomorrow on our robotics club. Are you comfortable explaining the navigation sensors?
Man: Sure, I built most of the wiring, so I can walk through how the infrared sensors avoid obstacles. My only worry is getting too technical for a general audience.
Woman: Yeah, good catch. The host mentioned most listeners aren't engineering majors, so everyday comparisons work way better than equations.
Man: Right, like comparing the sensors to how bats navigate in the dark—something people picture immediately.
Woman: That's a great analogy. Oh, and one more thing: we should arrive fifteen minutes early to test the microphones. Last time another club rushed in right at airtime and spent the first two minutes dealing with feedback.
Man: Definitely. Let's meet outside the studio door at nine forty-five.`,
      soal: [
        {
          pertanyaan: "What concern does Ben raise about the interview?",
          pilihan: ["He did not help build the club's robot", "He prefers speaking about fundraising rather than sensors", "He has a class conflict at ten o'clock", "His explanation might sound overly technical for non-engineers"],
          jawaban: "D",
          pembahasan: "Ben khawatir penjelasannya terlalu teknis untuk pendengar umum."
        },
        {
          pertanyaan: "Why does the woman mention another club's interview?",
          pilihan: ["To explain why arriving early for a mic check matters", "To praise their creative analogies", "To warn that the studio will be double-booked", "To suggest inviting that club to collaborate"],
          jawaban: "A",
          pembahasan: "Klub lain terlambat dan mengalami feedback mikrofon di awal siaran, sehingga penting datang lebih awal."
        },
        {
          pertanyaan: "When is the interview scheduled to begin?",
          pilihan: ["At 9:30", "At 9:45", "At 10:00", "At 10:15"],
          jawaban: "C",
          pembahasan: "Mereka harus datang 15 menit lebih awal dan sepakat bertemu pukul 9:45, berarti siaran dimulai pukul 10:00."
        }
      ]
    },
    {
      id: "l-015",
      tipe: "announcement",
      judul: "Annual Undergraduate Research Symposium",
      penulis: "TOEFL Bareng",
      aksen: "North American (en-US)",
      audio: "audio/l-015.mp3",
      transkrip: `Attention, undergraduate presenters. This is a reminder regarding next Friday's Annual Research Symposium in Founders Hall. Poster setup begins at eight thirty in the morning, and all display boards must be mounted before the opening remarks at nine forty-five. Please note that the symposium committee will provide easels and binder clips, but presenters are responsible for printing and transporting their own posters. If your project requires a power outlet for a laptop demonstration, you must confirm that request with the event coordinator by Tuesday at five p.m. so we can assign you to a perimeter table. Finally, lunch vouchers will be distributed at the registration desk only after the morning poster session concludes.`,
      soal: [
        {
          pertanyaan: "What must presenters bring themselves?",
          pilihan: ["Easels and display stands", "Printed copies of their posters", "Binder clips for mounting", "Lunch vouchers from their departments"],
          jawaban: "B",
          pembahasan: "Panitia menyediakan easel dan klip, tetapi peserta harus mencetak dan membawa poster sendiri."
        },
        {
          pertanyaan: "Who should contact the event coordinator by Tuesday at five p.m.?",
          pilihan: ["Anyone needing to skip the opening remarks", "Audience members arriving after nine forty-five", "Students who have not registered for lunch", "Presenters whose demonstrations require electricity"],
          jawaban: "D",
          pembahasan: "Peserta yang membutuhkan stopkontak untuk laptop harus mengonfirmasi agar mendapat meja di pinggir ruangan."
        },
        {
          pertanyaan: "When will lunch vouchers be handed out?",
          pilihan: ["After the morning poster session ends", "Before the opening remarks", "During morning poster setup", "At the end of Friday evening"],
          jawaban: "A",
          pembahasan: "Voucher makan siang dibagikan hanya setelah sesi poster pagi berakhir."
        }
      ]
    },
    {
      id: "l-016",
      tipe: "announcement",
      judul: "Temporary Relocation of the Writing Center",
      penulis: "TOEFL Bareng",
      aksen: "North American (en-US)",
      audio: "audio/l-016.mp3",
      transkrip: `Hello, everyone. Starting next Monday, all in-person appointments at the Campus Writing Center will temporarily relocate from Morrison Hall to the third floor of the Student Union while the building's air conditioning system is replaced. This change is expected to last three weeks. Existing appointment times remain unaffected, and online video consultations will continue on their regular schedule. Please be aware that the third floor of the Student Union does not have dedicated waiting seating during the noon rush, so we ask that you arrive no more than five minutes before your session. Check your campus email each Friday for updates on when we expect to reopen in Morrison Hall.`,
      soal: [
        {
          pertanyaan: "Why is the Writing Center moving temporarily?",
          pilihan: ["Morrison Hall is being permanently demolished", "More tutoring staff were hired this semester", "The building's cooling system is being replaced", "Student Union rooms have larger whiteboards"],
          jawaban: "C",
          pembahasan: "Pemindahan terjadi karena sistem pendingin udara (air conditioning) di Morrison Hall sedang diganti."
        },
        {
          pertanyaan: "What should students know about their previously booked appointments?",
          pilihan: ["All appointments must be moved online", "The scheduled times will stay the same", "Appointments during noon have been canceled", "Students must rebook through campus email"],
          jawaban: "B",
          pembahasan: "Jadwal janji temu yang sudah ada tidak berubah."
        },
        {
          pertanyaan: "Why are students asked not to arrive more than five minutes early?",
          pilihan: ["Tutors leave the building before sessions start", "The elevator closes during the noon rush", "Security checks take place right at session start", "Waiting space on the third floor is limited"],
          jawaban: "D",
          pembahasan: "Lantai tiga Student Union tidak memiliki area tunggu khusus pada jam sibuk siang hari."
        }
      ]
    },
    {
      id: "l-017",
      tipe: "academic-talk",
      judul: "The Bystander Effect in Social Psychology",
      penulis: "TOEFL Bareng",
      aksen: "North American (en-US)",
      audio: "audio/l-017.mp3",
      transkrip: `In social psychology, one of the most striking findings about human behavior is what's called the bystander effect. You might assume that if someone drops a heavy stack of books—or suffers a medical emergency—in a crowded plaza, having more witnesses would guarantee faster help. Surprisingly, controlled experiments consistently show the opposite: as the number of bystanders increases, any single person's likelihood of stepping in actually decreases.

Psychologists point to two main mechanisms. The first is diffusion of responsibility. When you're the only witness, the moral burden clearly falls on you. In a crowd, everyone silently assumes someone else has already called for help or will handle it. The second is pluralistic ignorance. People instinctively look to others to gauge how serious an ambiguous situation is. Because everyone is trying to stay calm and act unconcerned, the group collectively misreads silence as proof that nothing is wrong.

Interestingly, the effect weakens sharply when a situation is unmistakably dangerous or when a victim addresses one specific person directly—for instance, pointing and saying, 'You in the blue jacket, please call campus security.' That single move eliminates ambiguity and snaps responsibility back onto one individual.`,
      soal: [
        {
          pertanyaan: "What is the speaker's main point about the bystander effect?",
          pilihan: ["Larger crowds generally slow down individual willingness to help", "Emergencies rarely occur in crowded university plazas", "People refuse to help strangers because they fear legal penalties", "Only trained professionals notice medical emergencies"],
          jawaban: "A",
          pembahasan: "Makin banyak saksi di kerumunan, makin kecil kemungkinan individu tertentu mengambil inisiatif membantu."
        },
        {
          pertanyaan: "According to the lecture, what causes \"pluralistic ignorance\"?",
          pilihan: ["Witnesses deliberately ignore requests from victims", "People in cities do not know how to reach security services", "Bystanders interpret others' calm behavior as a sign there is no emergency", "Loud environments prevent people from hearing calls for help"],
          jawaban: "C",
          pembahasan: "Setiap orang meniru ketenangan orang lain sehingga kelompok salah mengira tidak ada situasi darurat."
        },
        {
          pertanyaan: "Why does the speaker quote a victim saying 'You in the blue jacket, please call campus security'?",
          pilihan: ["To criticize bystanders who wear bright clothing", "To show how to reduce diffusion of responsibility", "To prove that campus security responds slowly", "To suggest that medical emergencies are usually ambiguous"],
          jawaban: "B",
          pembahasan: "Menunjuk satu orang tertentu menghilangkan ambiguitas dan mengembalikan tanggung jawab langsung ke individu tersebut."
        },
        {
          pertanyaan: "Which factor would most likely encourage a bystander to intervene quickly?",
          pilihan: ["Being surrounded by thirty quiet pedestrians", "Seeing everyone else keep walking briskly", "Assuming the victim has already spoken to someone else", "Being the sole witness to a clearly serious injury"],
          jawaban: "D",
          pembahasan: "Menjadi satu-satunya saksi pada situasi yang jelas berbahaya menghilangkan efek kerumunan dan ambiguitas."
        }
      ]
    },
    {
      id: "l-018",
      tipe: "academic-talk",
      judul: "How Rain Shadows Shape Deserts",
      penulis: "TOEFL Bareng",
      aksen: "North American (en-US)",
      audio: "audio/l-018.mp3",
      transkrip: `If you glance at a climate map of the world, you'll notice that many major deserts sit remarkably close to lush, rainy mountain forests—sometimes separated by only a few dozen kilometers. One of the primary forces behind that dramatic contrast is the rain shadow effect.

Here is how it works. Moisture-laden winds blowing in from an ocean encounter a mountain range and are forced upward along the windward slope. As the air rises, atmospheric pressure drops, so the air expands and cools. Cool air holds far less water vapor than warm air, causing moisture to condense into clouds and fall heavily as rain or snow on the ocean-facing side.

By the time that air mass crests the mountain peaks and descends the opposite, or leeward, slope, it has already lost most of its moisture. Even more importantly, as the air sinks, higher pressure compresses and warms it, which further increases its capacity to hold vapor. Consequently, clouds evaporate instead of forming, leaving the leeward valley warm, dry, and often desert-like. That is why the western slopes of the Sierra Nevada support towering pine forests while the Great Basin just to the east stays remarkably arid.`,
      soal: [
        {
          pertanyaan: "What is the main topic of the lecture?",
          pilihan: ["How mountain ranges create wet and dry zones on opposite sides", "Why oceans produce stronger winds in summer", "Why pine forests fail to grow at high elevations", "How global climate maps measure rainfall"],
          jawaban: "A",
          pembahasan: "Pembicara menjelaskan mekanisme efek bayangan hujan (rain shadow) yang memicu sisi basah dan sisi kering di sekitar pegunungan."
        },
        {
          pertanyaan: "What happens to moist air as it rises up the windward slope?",
          pilihan: ["It compresses and warms rapidly", "It loses pressure without forming clouds", "It expands, cools, and releases precipitation", "It reverses direction back toward the ocean"],
          jawaban: "C",
          pembahasan: "Saat naik, tekanan turun, udara mengembang lalu mendingin sehingga uap air mengembun menjadi hujan/salju."
        },
        {
          pertanyaan: "Why do clouds tend to evaporate on the leeward side of the mountain?",
          pilihan: ["Winds are completely blocked by the peaks", "Sinking air warms under higher pressure and holds more vapor", "Vegetation absorbs all remaining humidity", "Sunlight is stronger only above desert basins"],
          jawaban: "B",
          pembahasan: "Udara yang turun terkompresi dan memanas sehingga kapasitas menahan uap air meningkat dan awan menguap."
        },
        {
          pertanyaan: "Why does the speaker mention the Sierra Nevada and the Great Basin?",
          pilihan: ["To disprove the theory of rain shadows", "To show how forests gradually migrate across mountains", "To compare two regions that receive equal annual snowfall", "To provide a concrete geographic example of the effect"],
          jawaban: "D",
          pembahasan: "Keduanya menjadi contoh nyata di alam antara lereng barat yang hijau dan cekungan timur yang kering."
        }
      ]
    },
    {
      id: "l-019",
      tipe: "academic-talk",
      judul: "The Broken-Window Metaphor vs. Collective Efficacy",
      penulis: "TOEFL Bareng",
      aksen: "North American (en-US)",
      audio: "audio/l-019.mp3",
      transkrip: `In urban sociology, few ideas have stirred as much debate as explaining why certain neighborhoods experience more crime than others. In the 1980s, a well-known framework called broken windows theory argued that visible signs of minor disorder—such as litter, graffiti, or unrepaired windows—signal to observers that nobody cares about the block, thereby inviting more serious offenses over time.

While that idea strongly influenced policing strategies in many cities, later empirical studies painted a more nuanced picture. When researchers controlled for poverty, residential stability, and social networks, physical disorder alone proved to be a surprisingly weak predictor of violent crime. Instead, another variable stood out far more clearly: collective efficacy.

Collective efficacy combines two elements—mutual trust among neighbors and their willingness to step in for the common good, like monitoring teens after school or organizing around a neighborhood issue. A block might have a few cracked sidewalks or older buildings, yet if residents know one another and share a sense of stewardship, serious crime tends to stay low. So modern urban scholars look less at broken windows themselves and more at the strength of the social fabric behind them.`,
      soal: [
        {
          pertanyaan: "According to broken windows theory, what effect do minor signs of disorder have?",
          pilihan: ["They signal neglect and may encourage more serious offenses", "They motivate residents to move to suburban towns immediately", "They reliably reduce property values without affecting crime", "They occur only in newly constructed neighborhoods"],
          jawaban: "A",
          pembahasan: "Teori broken windows berargumen tanda ketidakteraturan kecil memberi sinyal tidak ada pengawasan sehingga mengundang pelanggaran lebih besar."
        },
        {
          pertanyaan: "What did later empirical studies discover after accounting for poverty and stability?",
          pilihan: ["Physical disorder alone strongly caused violent crime", "Graffiti had no visibility in older neighborhoods", "Collective efficacy predicted crime patterns better than disorder alone", "Policing strategies fully eliminated social networks"],
          jawaban: "C",
          pembahasan: "Studi lanjutan menemukan ketidakteraturan fisik saja lemah sebagai prediktor dibanding collective efficacy."
        },
        {
          pertanyaan: "Which two elements make up \"collective efficacy\"?",
          pilihan: ["Strict curfews and modern street lighting", "Mutual trust and willingness to act for the common good", "High income levels and low population density", "Frequent patrols and newly repaired sidewalks"],
          jawaban: "B",
          pembahasan: "Pembicara mendefinisikannya sebagai kepercayaan timbal balik antarwarga dan kesediaan bertindak demi kepentingan bersama."
        },
        {
          pertanyaan: "What does the speaker imply about older neighborhoods with strong social ties?",
          pilihan: ["They rarely produce civic organizations", "They always eliminate poverty within a decade", "They require complete physical renovation to stay safe", "They can still maintain low serious crime despite minor wear"],
          jawaban: "D",
          pembahasan: "Meskipun trotoar retak atau bangunan tua, rasa memiliki dan ikatan warga menjaga angka kejahatan tetap rendah."
        }
      ]
    },

    {
      id: "l-020",
      tipe: "choose-response",
      judul: "Multi-Accent Campus Exchanges (Set 1)",
      penulis: "TOEFL Bareng",
      aksen: "Mixed: US · UK · AU · NZ · CA",
      soal: [
        {
          audio: "audio/l-020-0.mp3",
          aksen: "British (en-GB)",
          ucapan: "I'm afraid the lecture theatre on the ground floor has been double-booked this afternoon.",
          pilihan: ["No worries—let's check whether the seminar room upstairs is free.", "I read that book on the bus yesterday.", "The floor was painted bright blue.", "I haven't booked my flight home yet."],
          jawaban: "A",
          pembahasan: "Aksen British (en-GB): ruang kuliah bentrok jadwal; respons alami adalah mencari ruang pengganti di lantai atas."
        },
        {
          audio: "audio/l-020-1.mp3",
          aksen: "Australian (en-AU)",
          ucapan: "Have you had a chance to look over the draft questionnaire before our field trip?",
          pilihan: ["The trip takes about three hours by coach.", "I haven't bought a raincoat yet.", "Yes, I left a couple of comments on the third section.", "She stood by the entrance door."],
          jawaban: "C",
          pembahasan: "Aksen Australian (en-AU): menjawab apakah sudah meninjau draf kuesioner dengan menyebut catatan pada bagian ketiga."
        },
        {
          audio: "audio/l-020-2.mp3",
          aksen: "Canadian (en-CA)",
          ucapan: "We're running a bit behind schedule on the lab calibration—could you push back the demo by twenty minutes?",
          pilihan: ["I pushed the chair closer to the desk.", "Twenty minutes is shorter than an hour.", "The laboratory is open on Tuesdays.", "Sure, I'll let the visiting students know right away."],
          jawaban: "D",
          pembahasan: "Aksen Canadian (en-CA): permintaan menggeser jadwal demo; respons tepat adalah menyetujui dan mengabari peserta."
        },
        {
          audio: "audio/l-020-3.mp3",
          aksen: "New Zealand (en-NZ)",
          ucapan: "I can't seem to download the dataset from the university portal; it keeps timing out.",
          pilihan: ["I downloaded a movie last weekend.", "You might try switching from guest Wi-Fi to the campus network.", "The portal opened in 2018.", "Yes, time goes by quickly."],
          jawaban: "B",
          pembahasan: "Aksen New Zealand (en-NZ): menawarkan solusi teknis yang relevan saat portal gagal mengunduh data."
        },
        {
          audio: "audio/l-020-4.mp3",
          aksen: "North American (en-US)",
          ucapan: "Would it throw off your weekend plans if we moved our editing session to Sunday evening?",
          pilihan: ["I threw the empty box into recycling.", "The movie was edited by a famous director.", "Sunday evening actually works even better for me.", "No, my plan is printed on paper."],
          jawaban: "C",
          pembahasan: "Aksen North American (en-US): idiom 'throw off your plans' (mengganggu rencana); dijawab bahwa Minggu malam justru lebih cocok."
        }
      ]
    },
    {
      id: "l-021",
      tipe: "choose-response",
      judul: "Multi-Accent Workplace & Academic Exchanges (Set 2)",
      penulis: "TOEFL Bareng",
      aksen: "Mixed: UK · AU · CA · NZ · US",
      soal: [
        {
          audio: "audio/l-021-0.mp3",
          aksen: "British (en-GB)",
          ucapan: "Is the shuttle to the botanical research station still leaving from the east car park?",
          pilihan: ["The park has plenty of shade trees.", "Yes, I parked near the bank downtown.", "Actually, they shifted it to the north gate while the pavement is repaved.", "My bicycle chain broke last night."],
          jawaban: "C",
          pembahasan: "Aksen British (en-GB): mengoreksi lokasi keberangkatan shuttle ke gerbang utara."
        },
        {
          audio: "audio/l-021-1.mp3",
          aksen: "Australian (en-AU)",
          ucapan: "I was hoping to squeeze in an appointment with the career adviser before the job fair.",
          pilihan: ["She has one cancellation left at eleven thirty tomorrow.", "The fair usually sells handmade crafts.", "I squeezed fresh oranges for breakfast.", "Yes, advising requires patience."],
          jawaban: "A",
          pembahasan: "Aksen Australian (en-AU): 'squeeze in an appointment' berarti menyelipkan jadwal; dijawab adanya slot kosong jam 11:30."
        },
        {
          audio: "audio/l-021-2.mp3",
          aksen: "New Zealand (en-NZ)",
          ucapan: "Don't forget to cc the project coordinator when you circulate the revised budget.",
          pilihan: ["The budget was discussed in economics.", "No, I haven't bought a calculator.", "I circulated around the track twice.", "Good reminder—I'll add her email address right now."],
          jawaban: "D",
          pembahasan: "Aksen New Zealand (en-NZ): tanggapan alami terhadap pengingat menyalin (cc) koordinator proyek dalam email."
        },
        {
          audio: "audio/l-021-3.mp3",
          aksen: "Canadian (en-CA)",
          ucapan: "How come the recording studio lights are still switched on?",
          pilihan: ["The lights are usually bright white.", "Because the audio club is finishing a podcast episode inside.", "I switched my major to history last year.", "Yes, the studio was painted recently."],
          jawaban: "B",
          pembahasan: "Aksen Canadian (en-CA): 'How come...?' menanyakan alasan mengapa lampu studio masih menyala."
        },
        {
          audio: "audio/l-021-4.mp3",
          aksen: "North American (en-US)",
          ucapan: "I'd love to attend the keynote address, but I have a lab practical that overlaps by half an hour.",
          pilihan: ["I attended high school near the river.", "The address is printed on the envelope.", "They're planning to livestream it and post the recording afterward.", "Half an hour equals thirty minutes."],
          jawaban: "C",
          pembahasan: "Aksen North American (en-US): memberikan alternatif praktis berupa livestream dan rekaman ulang."
        }
      ]
    },
    {
      id: "l-022",
      tipe: "conversation",
      judul: "Revising a Thesis Methodology Chapter",
      penulis: "TOEFL Bareng",
      aksen: "British (en-GB) & US (en-US)",
      audio: "audio/l-022.mp3",
      transkrip: `Woman: Good afternoon, Dr. Hayes. Thank you for making time to go through my methodology chapter.
Man: Happy to help. Overall, your survey design is solid—your sample size is well justified and the consent steps are crystal clear. There is one section, though, where a committee reader might push back.
Woman: Let me guess—is it the wording of the open-ended questions at the end?
Man: Actually, no, those are quite balanced. My concern is the recruitment channel. You mentioned distributing the link exclusively through graduate student email lists.
Woman: Right, because they were the easiest group to reach before the break.
Man: That's understandable, but remember your research title claims to represent 'young adults entering the workforce.' If you only sample graduate students, you'll leave out apprentices, vocational trainees, and anyone who started working right after secondary school.
Woman: Oh, I see the gap now. What if I also reach out through the community college career office and local trade associations?
Man: That would strengthen your external validity considerably. Revise that sampling paragraph and drop it in my inbox by Friday.`,
      soal: [
        {
          pertanyaan: "What part of the student's chapter concerns Dr. Hayes most?",
          pilihan: ["The inadequate total sample size", "The unclear wording of open-ended survey questions", "The overly narrow recruitment pool compared with her research claim", "The missing ethics consent documentation"],
          jawaban: "C",
          pembahasan: "Judul penelitian mengklaim mencakup 'young adults entering the workforce', tetapi rekrutmen hanya melalui milis mahasiswa pascasarjana."
        },
        {
          pertanyaan: "Why did the student originally use graduate student email lists?",
          pilihan: ["They were the most convenient group to contact before the break", "She wanted to exclude vocational trainees intentionally", "Her grant prohibited contacting community colleges", "Local trade associations declined to participate"],
          jawaban: "A",
          pembahasan: "Ia mengaku memilih kelompok tersebut karena paling mudah dijangkau sebelum masa libur."
        },
        {
          pertanyaan: "What does Dr. Hayes say adding community college and trade association participants will improve?",
          pilihan: ["Data entry speed", "Open-ended question length", "Printing costs for the thesis", "External validity of the study"],
          jawaban: "D",
          pembahasan: "Dosen menyatakan sampel yang lebih beragam akan memperkuat validitas eksternal (external validity)."
        }
      ]
    },
    {
      id: "l-023",
      tipe: "conversation",
      judul: "Checking Out Fieldwork Monitoring Gear",
      penulis: "TOEFL Bareng",
      aksen: "Australian (en-AU) & Canadian (en-CA)",
      audio: "audio/l-023.mp3",
      transkrip: `Man: Hi there, I'm here to pick up the portable water-quality sensors reserved for Professor Patel's ecology field course.
Woman: No worries, let's check the booking sheet... Yes, two sensor kits under your team's name. Just a heads-up, though: kit number four needs a quick battery swap because the last crew brought it back at fifteen percent.
Man: Oh, good thing I came in the morning instead of right before we drive out. How long does the backup battery usually last?
Woman: Around six continuous hours in cold river water—maybe slightly longer in warmer conditions. I'll pack two spares in the waterproof case just in case.
Man: Thanks! Also, do we need to recalibrate the pH probes at the river site, or were they checked here?
Woman: We calibrated them in the lab yesterday, so you're right to go straight into sampling. Still, rinse the probes with distilled water between each stream location so residue doesn't skew your readings.
Man: Got it. I'll bring both kits back on Monday afternoon before four.`,
      soal: [
        {
          pertanyaan: "Why does the coordinator mention kit number four?",
          pilihan: ["Its pH probe is permanently broken", "Its battery needs replacing because it was returned nearly empty", "Another research group accidentally took its case", "It cannot be used in cold river water"],
          jawaban: "B",
          pembahasan: "Tim sebelumnya mengembalikan kit nomor empat dengan sisa baterai hanya 15%, sehingga perlu diganti."
        },
        {
          pertanyaan: "What is the student instructed to do between sampling locations?",
          pilihan: ["Fully recalibrate the sensors using river water", "Call the lab after every single reading", "Charge the waterproof case inside the van", "Rinse the probes with distilled water"],
          jawaban: "D",
          pembahasan: "Koordinator meminta membilas probe dengan air suling (distilled water) antarlokasi agar residu tidak mengacaukan pembacaan."
        },
        {
          pertanyaan: "What can be inferred about the student's fieldwork plan?",
          pilihan: ["The team will test more than one stream location", "The team intends to keep the gear for two full weeks", "They are leaving after four o'clock today", "They forgot to reserve the kits in advance"],
          jawaban: "A",
          pembahasan: "Instruksi membilas probe 'between each stream location' menyiratkan tim akan mengambil sampel di beberapa lokasi aliran."
        }
      ]
    },
    {
      id: "l-024",
      tipe: "conversation",
      judul: "Ordering Historical Newspapers via Interlibrary Loan",
      penulis: "TOEFL Bareng",
      aksen: "New Zealand (en-NZ) & British (en-GB)",
      audio: "audio/l-024.mp3",
      transkrip: `Woman: Excuse me, I'm trying to track down a series of regional newspapers from 1923 for my linguistics project, and our library catalogue doesn't list them.
Man: Let me run a quick search across our partner archives. Ah, right—two university libraries overseas hold those issues, but only on microfilm. Physical copies are far too fragile to ship.
Woman: Microfilm works fine for me. How long does an interlibrary loan usually take to arrive?
Man: Typically between seven and ten working days. Once the reels turn up here, you'll have three weeks to view them in the reading room on the second floor—unfortunately, they can't leave the building.
Woman: Three weeks is plenty. Is there any fee for students?
Man: None for standard loans. Just make sure you fill in the exact month and issue dates on the online request form, because vague requests slow down the overseas archivist.`,
      soal: [
        {
          pertanyaan: "Why aren't the original 1923 newspapers sent through interlibrary loan?",
          pilihan: ["They are reserved exclusively for faculty members", "The student refused to pay international shipping", "They were permanently lost in a warehouse fire", "They are too fragile to transport safely"],
          jawaban: "D",
          pembahasan: "Salinan fisik aslinya terlalu rapuh untuk dikirim, sehingga hanya tersedia dalam bentuk mikrofilm."
        },
        {
          pertanyaan: "What restriction applies to the microfilm reels once they arrive?",
          pilihan: ["They must be viewed inside the second-floor reading room", "They can only be borrowed for forty-eight hours", "Students must pay a deposit per reel", "Only printed photocopies may be inspected"],
          jawaban: "A",
          pembahasan: "Gulungan mikrofilm tidak boleh dibawa keluar gedung dan hanya dapat dilihat di ruang baca lantai dua."
        },
        {
          pertanyaan: "Why does the librarian ask the student to list exact issue dates?",
          pilihan: ["To prove the articles are older than 100 years", "To determine the student's late fee rate", "To avoid delaying staff at the overseas archive", "To reserve a computer terminal automatically"],
          jawaban: "C",
          pembahasan: "Permintaan yang kurang spesifik memperlambat kerja petugas arsip di luar negeri."
        }
      ]
    },
    {
      id: "l-025",
      tipe: "announcement",
      judul: "Scheduled Fire Safety Drill in Science Block",
      penulis: "TOEFL Bareng",
      aksen: "British (en-GB)",
      audio: "audio/l-025.mp3",
      transkrip: `Good morning, everyone. Please note that the university will conduct a mandatory fire evacuation drill inside the Faraday Science Block this Thursday at ten fifteen in the morning. When the alarm sounds, all students, staff, and laboratory guests must leave immediately using the nearest marked stairwell—please do not use the lifts at any time. Instructors running active heating equipment are asked to shut off gas valves safely before exiting, and everyone should gather on the lawn beside the clock tower rather than blocking the roadway. Wait there until a safety warden wearing a high-visibility vest clears the building for re-entry. The entire exercise is expected to take no longer than twenty minutes.`,
      soal: [
        {
          pertanyaan: "What must people avoid during the evacuation drill?",
          pilihan: ["Using the marked stairwells", "Shutting off gas valves before leaving", "Using the lifts (elevators) and blocking the roadway", "Waiting for instructions from a safety warden"],
          jawaban: "C",
          pembahasan: "Pengumuman melarang penggunaan lift dan meminta peserta tidak menghalangi jalan raya."
        },
        {
          pertanyaan: "Where should evacuees assemble after leaving the building?",
          pilihan: ["On the lawn next to the clock tower", "Inside the ground-floor lobby", "Across the main parking garage", "Outside the campus library café"],
          jawaban: "A",
          pembahasan: "Titik kumpul berada di lapangan rumput di samping menara jam (clock tower)."
        },
        {
          pertanyaan: "When are students permitted to go back inside Faraday Science Block?",
          pilihan: ["Ten minutes after the alarm stops", "Immediately after exiting the stairwell", "As soon as instructors shut off the gas valves", "Once a safety warden clears the building for re-entry"],
          jawaban: "D",
          pembahasan: "Peserta harus menunggu sampai petugas keselamatan berrompi visibilitas tinggi menyatakan gedung aman dimasuki kembali."
        }
      ]
    },
    {
      id: "l-026",
      tipe: "announcement",
      judul: "Global Exchange Scholarship Briefing",
      penulis: "TOEFL Bareng",
      aksen: "Australian (en-AU)",
      audio: "audio/l-026.mp3",
      transkrip: `Hi, everyone—quick announcement for second- and third-year undergraduates considering a semester abroad next year. The International Office is hosting a Global Exchange Scholarship briefing this Wednesday at four p.m. in Lecture Hall C. Past scholarship recipients will talk through how they planned their subject credits, managed housing applications, and stretched living stipends while overseas. Attendance is free, though seating is capped at ninety students, so please RSVP through the student portal before Tuesday evening. If you're unable to attend in person due to a practical or shift, don't worry—a recorded summary and downloadable checklist will be posted on the exchange website on Friday morning.`,
      soal: [
        {
          pertanyaan: "Who is the primary audience for this announcement?",
          pilihan: ["Second- and third-year undergraduates interested in studying abroad", "First-year graduate students seeking laboratory jobs", "Visiting international faculty teaching in Lecture Hall C", "High school seniors touring the campus"],
          jawaban: "A",
          pembahasan: "Pengumuman ditujukan bagi mahasiswa S1 tahun kedua dan ketiga yang tertarik pertukaran pelajar."
        },
        {
          pertanyaan: "Why should interested students RSVP before Tuesday evening?",
          pilihan: ["To qualify for a guaranteed living stipend", "To unlock the Friday online video", "To receive a private meeting with past recipients", "Because hall seating is limited to ninety attendees"],
          jawaban: "D",
          pembahasan: "Kapasitas kursi dibatasi 90 orang sehingga perlu konfirmasi kehadiran (RSVP)."
        },
        {
          pertanyaan: "What option is available for students who have a schedule conflict on Wednesday?",
          pilihan: ["Rescheduling the briefing for Saturday morning", "Accessing a recorded summary and checklist online on Friday", "Requesting a printed booklet from the dorm front desk", "Joining a phone hotline after Tuesday evening"],
          jawaban: "B",
          pembahasan: "Ringkasan rekaman dan checklist dapat diunduh di situs exchange mulai Jumat pagi."
        }
      ]
    },
    {
      id: "l-027",
      tipe: "academic-talk",
      judul: "Glacial Erratics and Ancient Ice Sheets",
      penulis: "TOEFL Bareng",
      aksen: "Canadian (en-CA)",
      audio: "audio/l-027.mp3",
      transkrip: `If you ever hike through parts of Canada or the northern United States, you might stumble across an enormous boulder sitting alone in the middle of a grassy field—a rock whose mineral makeup doesn't match the bedrock beneath it at all. Geologists call these misplaced boulders glacial erratics.

During the last ice age, continental ice sheets thousands of meters thick slowly scraped across vast regions of North America. As glaciers advanced, they plucked loose stones and massive slabs of granite straight from mountain ridges and carried them embedded inside or atop the moving ice. Unlike fast rivers, which tumble rocks into smooth pebbles and sort them by weight, slow-moving glaciers transport objects of wildly different sizes together without wearing them down nearly as much.

When the climate eventually warmed and the ice retreated, those trapped rocks simply dropped straight onto whatever terrain happened to lie underneath—sometimes hundreds of kilometers from their original source. By matching the chemistry of an erratic back to its parent outcrop, geologists can reconstruct the exact direction and reach of ancient ice sheets long after the ice itself has vanished.`,
      soal: [
        {
          pertanyaan: "What defines a boulder as a \"glacial erratic\"?",
          pilihan: ["It contains fossils from tropical ocean floors", "Its composition differs sharply from the local bedrock beneath it", "It has been worn into a perfectly round pebble by rivers", "It lies exclusively on top of active mountain volcanoes"],
          jawaban: "B",
          pembahasan: "Glacial erratic adalah batu besar yang komposisi mineralnya tidak cocok dengan batuan dasar di tempatnya berada."
        },
        {
          pertanyaan: "How do glaciers transport rocks differently from fast-flowing rivers?",
          pilihan: ["Glaciers carry mixed sizes together with less rounding and sorting", "Glaciers dissolve granite into fine sand quickly", "Glaciers only move lightweight stones downhill", "Glaciers deposit rocks solely inside deep ocean trenches"],
          jawaban: "A",
          pembahasan: "Berbeda dari sungai yang menghaluskan dan memilah berat batuan, gletser membawa berbagai ukuran batu bersamaan."
        },
        {
          pertanyaan: "Why do geologists study the chemical makeup of erratics?",
          pilihan: ["To estimate future river flood levels", "To locate active diamond mines beneath cities", "To determine the age of surrounding grass fields", "To trace ancient glacier movement paths back to source rock"],
          jawaban: "D",
          pembahasan: "Mencocokkan kimia batu dengan batuan asalnya (parent outcrop) memetakan arah dan jangkauan lapisan es purba."
        },
        {
          pertanyaan: "What caused the boulders to remain in open fields far from their origin?",
          pilihan: ["Earthquakes launched them across northern plains", "Human farmers dragged them out of neighboring valleys", "Warming climates melted the ice sheets that carried them", "Seasonal winds gradually rolled them across flat land"],
          jawaban: "C",
          pembahasan: "Saat iklim menghangat dan es mencair, batuan yang terperangkap jatuh tepat di permukaan di bawahnya."
        }
      ]
    },
    {
      id: "l-028",
      tipe: "academic-talk",
      judul: "Why Did So Many Books Shift Away From Latin?",
      penulis: "TOEFL Bareng",
      aksen: "British (en-GB)",
      audio: "audio/l-028.mp3",
      transkrip: `When we discuss the invention of movable type printing in fifteenth-century Europe, people tend to picture religious texts and classical Latin treatises rolling off the press. And at first, Latin genuinely dominated printed output—after all, scholars across the continent shared Latin as a common academic language, which gave early publishers a borderless market.

Yet within roughly a century, the balance shifted dramatically toward vernacular languages like German, French, Italian, and English. Why did that happen? Economics played a decisive role. A printing press required substantial upfront investment in metal type, paper, and skilled labour. To recoup those costs quickly, commercial printers couldn't rely solely on a narrow circle of university-trained readers; they needed far larger domestic audiences.

Printing practical manuals, pamphlets, historical chronicles, and poetry in everyday speech opened books to merchants, artisans, and literate townspeople. Unexpectedly, that commercial move also reshaped the languages themselves: choosing one regional dialect for mass print tended to elevate it as the national standard, quietly fixing spelling and grammar rules for generations to come.`,
      soal: [
        {
          pertanyaan: "Why did early European printers initially favor publishing books in Latin?",
          pilihan: ["Latin was much cheaper to typeset than local dialects", "Vernacular languages lacked written alphabets", "Local governments banned printing in everyday speech", "Latin allowed books to reach scholars across different regions"],
          jawaban: "D",
          pembahasan: "Bahasa Latin dipakai bersama oleh kaum terpelajar lintas negara sehingga menciptakan pasar akademik tanpa batas."
        },
        {
          pertanyaan: "What major factor encouraged printers to publish more vernacular books?",
          pilihan: ["A sudden shortage of paper imported from Asia", "The financial need to sell to larger local audiences", "Orders from universities to abandon Latin instruction", "Declining literacy among merchants and artisans"],
          jawaban: "B",
          pembahasan: "Investasi awal percetakan sangat besar sehingga percetakan membutuhkan pasar pembaca domestik yang jauh lebih luas."
        },
        {
          pertanyaan: "Which unintended linguistic outcome followed mass vernacular printing?",
          pilihan: ["Certain regional dialects became standardized national languages", "All European languages merged into a single hybrid tongue", "Local spelling rules became more erratic over time", "Poetry disappeared from commercial print shops"],
          jawaban: "A",
          pembahasan: "Pemilihan satu dialek untuk cetak massal mengangkatnya menjadi standar nasional sekaligus membakukan ejaan dan tata bahasa."
        },
        {
          pertanyaan: "What is the professor's primary purpose in this lecture?",
          pilihan: ["To compare paper-making techniques across medieval cities", "To argue that Latin remains superior for modern science", "To explain how economic pressures drove the shift from Latin to vernacular print", "To describe the biography of early bookbinders"],
          jawaban: "C",
          pembahasan: "Kuliah menjelaskan peran faktor ekonomi percetakan dalam mendorong peralihan dari Latin ke bahasa sehari-hari."
        }
      ]
    },
    {
      id: "l-029",
      tipe: "academic-talk",
      judul: "Why Island Birds Evolve Flightlessness",
      penulis: "TOEFL Bareng",
      aksen: "New Zealand (en-NZ)",
      audio: "audio/l-029.mp3",
      transkrip: `Here in New Zealand, we're surrounded by remarkable examples of flightless birds—from the famous kiwi to the nocturnal kakapo parrot. It's a pattern evolutionary biologists see repeatedly on remote islands around the globe. So why would a lineage give up something as seemingly advantageous as flight?

The answer comes down to an energetic trade-off. Flight is astonishingly expensive. Maintaining powerful chest muscles, hollow bones, and high metabolic rates consumes a huge share of a bird's daily energy budget. On a mainland continent teeming with foxes, cats, and snakes, that cost is well worth paying because flying provides an instant escape route.

On isolated oceanic islands that historically lacked native ground predators, however, that survival pressure all but vanished. Individuals that devoted fewer calories to flight muscles could instead allocate energy toward larger body size, longer lifespans, or surviving lean winters when food was scarce. Over many generations, natural selection favored smaller wings and heavier frames. That adaptation worked wonderfully for millennia—until human arrivals accidentally introduced mammals like rats and stoats, leaving ground-dwelling island birds dangerously exposed.`,
      soal: [
        {
          pertanyaan: "What major disadvantage of flight does the speaker highlight?",
          pilihan: ["It limits birds strictly to tropical climates", "It prevents birds from digesting island seeds", "It requires enormous daily energy to sustain", "It drastically shortens bird lifespans on continents"],
          jawaban: "C",
          pembahasan: "Terbang sangat mahal secara energi karena harus memelihara otot dada kuat dan laju metabolisme tinggi."
        },
        {
          pertanyaan: "Why did flightlessness evolve frequently on isolated islands?",
          pilihan: ["Island winds were too strong for wings to function", "Island trees were too short for safe nesting", "Mainland birds deliberately migrated to avoid winter", "The absence of native ground predators removed the main benefit of flying"],
          jawaban: "D",
          pembahasan: "Tanpa predator darat asli, tekanan evolusi untuk mempertahankan kemampuan terbang sebagai pelarian hampir hilang."
        },
        {
          pertanyaan: "How did flightless species benefit from investing less energy in wing muscles?",
          pilihan: ["They could redirect energy to larger size or surviving scarce winters", "They developed brighter feathers for escaping snakes", "They gained the ability to swim across open oceans", "They stopped needing food during summer months"],
          jawaban: "A",
          pembahasan: "Energi dapat dialihkan ke ukuran tubuh lebih besar, usia lebih panjang, atau ketahanan menghadapi musim paceklik."
        },
        {
          pertanyaan: "What made these birds suddenly vulnerable in more recent history?",
          pilihan: ["Rapid loss of hollow bone structure during earthquakes", "Predatory mammals introduced by arriving humans", "Overpopulation of native kiwi species", "Higher temperatures melting island glaciers"],
          jawaban: "B",
          pembahasan: "Kedatangan manusia yang membawa mamalia predator seperti tikus dan cerpelai membuat burung darat sangat rentan."
        }
      ]
    },
    {
      "id": "l-030",
      "tipe": "choose-response",
      "judul": "Around the Residence Hall",
      "penulis": "Claude (AI)",
      "soal": [
        {
          "ucapan": "Do you know when the laundry room closes tonight?",
          "pilihan": [
            "I washed all of my towels last Sunday.",
            "I think it stays open until midnight.",
            "It's the second door past the stairs.",
            "No, my clothes are still a little damp."
          ],
          "jawaban": "B",
          "pembahasan": "Pertanyaannya soal jam tutup ruang cuci, dan hanya respons ini yang memberi perkiraan waktu."
        },
        {
          "ucapan": "Your music was pretty loud last night.",
          "pilihan": [
            "Thanks, I've been practicing that song.",
            "Yes, I'd love to hear it sometime soon.",
            "Sorry, I didn't realize you could hear it.",
            "The concert starts at eight tonight, I believe."
          ],
          "jawaban": "C",
          "pembahasan": "Ucapan itu keluhan halus, sehingga respons yang wajar adalah meminta maaf."
        },
        {
          "ucapan": "Would you like a hand carrying those boxes upstairs?",
          "pilihan": [
            "The upstairs kitchen is usually very clean.",
            "No, I haven't seen your boxes anywhere.",
            "I handed them in at the front desk already.",
            "That'd be great. This one's really heavy."
          ],
          "jawaban": "D",
          "pembahasan": "Tawaran bantuan dijawab dengan menerimanya dan menjelaskan alasannya."
        },
        {
          "ucapan": "Why is the elevator not working again?",
          "pilihan": [
            "Yes, I've been working there since May.",
            "By taking the stairs next to the lobby.",
            "I usually take it to the fourth floor.",
            "Someone said they're replacing a part."
          ],
          "jawaban": "D",
          "pembahasan": "\"Why\" menanyakan penyebab, yaitu ada komponen yang sedang diganti."
        },
        {
          "ucapan": "I can't believe our rent is going up next term.",
          "pilihan": [
            "I know. I may need to pick up extra shifts.",
            "The term paper is due in about two weeks.",
            "You can rent a bike near the main gate.",
            "I went up to the roof last night to see the view."
          ],
          "jawaban": "A",
          "pembahasan": "Keluhan kenaikan sewa ditanggapi dengan setuju dan menyebut dampaknya."
        }
      ]
    },
    {
      "id": "l-031",
      "tipe": "choose-response",
      "judul": "Lunch Line Small Talk",
      "penulis": "Claude (AI)",
      "soal": [
        {
          "ucapan": "Is this seat taken?",
          "pilihan": [
            "It's a very comfortable chair.",
            "Yes, I took it home.",
            "About twenty minutes ago.",
            "No, go right ahead."
          ],
          "jawaban": "D",
          "pembahasan": "Penanya ingin duduk; respons ini mempersilakannya."
        },
        {
          "ucapan": "How's the soup today?",
          "pilihan": [
            "By adding some more water.",
            "I had a sandwich yesterday.",
            "It's served until two o'clock.",
            "A bit salty, to be honest."
          ],
          "jawaban": "D",
          "pembahasan": "\"How's the soup\" meminta penilaian rasa."
        },
        {
          "ucapan": "I forgot my meal card back in my room.",
          "pilihan": [
            "Don't worry, I can cover you this time.",
            "Your room is bigger than mine, I think.",
            "The card game was a lot of fun, wasn't it?",
            "I never forget a face, even after years."
          ],
          "jawaban": "A",
          "pembahasan": "Teman lupa kartu makan, jadi respons yang wajar adalah menawarkan membayarkan."
        },
        {
          "ucapan": "Aren't you usually in class at this hour?",
          "pilihan": [
            "It was canceled, so I've got a free afternoon.",
            "I usually order the same thing every single time.",
            "Yes, the clock in this hall runs a little fast.",
            "The classroom is on the other side of campus."
          ],
          "jawaban": "A",
          "pembahasan": "Penanya heran melihatnya; pembatalan kelas menjelaskan mengapa ia ada di sana."
        },
        {
          "ucapan": "Should we grab a table outside or stay in?",
          "pilihan": [
            "The table was delivered last week.",
            "I stayed in that city for over a month.",
            "I grabbed an extra napkin for you.",
            "It looks like it might rain any minute."
          ],
          "jawaban": "D",
          "pembahasan": "Jawaban tidak langsung: kemungkinan hujan berarti sebaiknya tetap di dalam."
        }
      ]
    },
    {
      "id": "l-032",
      "tipe": "choose-response",
      "judul": "Between Classes",
      "penulis": "Claude (AI)",
      "soal": [
        {
          "ucapan": "Did you catch what the professor said about the final?",
          "pilihan": [
            "I caught the early bus this morning.",
            "Finally, I finished the last chapter.",
            "Only that it won't include chapter nine.",
            "She's been teaching here for years."
          ],
          "jawaban": "C",
          "pembahasan": "Pertanyaannya tentang informasi ujian akhir, dan respons ini menyampaikan yang ia dengar."
        },
        {
          "ucapan": "I'm not sure I understood today's lecture at all.",
          "pilihan": [
            "We could go over it together after lunch.",
            "The lecture hall seats about three hundred.",
            "I'm sure the meeting was moved to Friday.",
            "You should stand closer to the microphone."
          ],
          "jawaban": "A",
          "pembahasan": "Keluhan tidak paham ditanggapi dengan tawaran belajar bersama."
        },
        {
          "ucapan": "When are you planning to start the research paper?",
          "pilihan": [
            "I planned the whole trip with my two cousins.",
            "It should be at least ten pages, double-spaced.",
            "The research center is across from the library.",
            "Honestly, I've already written the introduction."
          ],
          "jawaban": "D",
          "pembahasan": "\"When\" dijawab secara tidak langsung: ia sudah mulai karena pendahuluannya telah ditulis."
        },
        {
          "ucapan": "Could you send me the slides from Tuesday?",
          "pilihan": [
            "Tuesday works much better for me than Monday.",
            "I sent my application to two other programs.",
            "Sure, I'll email them as soon as I get home.",
            "The slide at the playground is being painted."
          ],
          "jawaban": "C",
          "pembahasan": "Permintaan salindia disanggupi beserta waktu pengirimannya."
        },
        {
          "ucapan": "You've been in the lab all day, haven't you?",
          "pilihan": [
            "The lab manual costs about thirty dollars.",
            "Since seven. These samples take forever.",
            "All of them have been there at least once.",
            "No, the day shift pays a little less."
          ],
          "jawaban": "B",
          "pembahasan": "Ia mengiyakan secara tersirat: sudah di sana sejak pukul tujuh."
        }
      ]
    },
    {
      "id": "l-033",
      "tipe": "choose-response",
      "judul": "Study Group Check-ins",
      "penulis": "Claude (AI)",
      "soal": [
        {
          "ucapan": "Who's going to take notes for our group today?",
          "pilihan": [
            "I did it last time, so maybe Priya could.",
            "Today is the warmest day we've had this month.",
            "I took the notes back to the shop on Monday.",
            "The group discount applies to five or more."
          ],
          "jawaban": "A",
          "pembahasan": "Pertanyaan \"who\" dijawab dengan mengusulkan orang lain dan alasannya."
        },
        {
          "ucapan": "Why don't we split the reading into three parts?",
          "pilihan": [
            "Good idea. I can take the first section.",
            "Because the library was closed on Sunday.",
            "The third floor is usually the quietest one.",
            "I split my time between two part-time jobs."
          ],
          "jawaban": "A",
          "pembahasan": "\"Why don't we\" adalah usulan, dan respons ini menyetujuinya."
        },
        {
          "ucapan": "Has anyone heard from Daniel about the charts?",
          "pilihan": [
            "I heard that song on the radio earlier.",
            "Not a word since Wednesday, I'm afraid.",
            "Anyone can join if they sign up online.",
            "The chart on the wall is out of date."
          ],
          "jawaban": "B",
          "pembahasan": "Ditanya ada kabar atau tidak; jawabannya belum ada sejak Rabu."
        },
        {
          "ucapan": "I thought we were meeting in Room 204.",
          "pilihan": [
            "There are about 204 pages in it.",
            "Nice to meet you. I'm in biology.",
            "We were, but it was double-booked.",
            "I thought the movie was too long."
          ],
          "jawaban": "C",
          "pembahasan": "Respons menjelaskan mengapa tempat pertemuan berubah."
        },
        {
          "ucapan": "Do you think we'll finish the presentation by Friday?",
          "pilihan": [
            "Yes, I think the projector is in the closet.",
            "Only if nobody else adds any new sections.",
            "Friday's presenter spoke a little too quickly.",
            "I finished second in the race last weekend."
          ],
          "jawaban": "B",
          "pembahasan": "Jawaban bersyarat: selesai asalkan tidak ada tambahan bagian baru."
        }
      ]
    },
    {
      "id": "l-034",
      "tipe": "choose-response",
      "judul": "Errands on Campus",
      "penulis": "Claude (AI)",
      "soal": [
        {
          "ucapan": "Where can I get my parking permit?",
          "pilihan": [
            "You can get there in ten minutes or so.",
            "Permits are not my favorite subject.",
            "Try the security office by the east gate.",
            "I parked there for nearly three hours."
          ],
          "jawaban": "C",
          "pembahasan": "\"Where\" dijawab dengan lokasi pengurusan izin parkir."
        },
        {
          "ucapan": "The bookstore won't take this calculator back without a receipt.",
          "pilihan": [
            "Did you check your email? They may have sent one.",
            "The bookstore has a nice display near its front window.",
            "I calculated the total twice, and it came out the same.",
            "You can take the back entrance after six in the evening."
          ],
          "jawaban": "A",
          "pembahasan": "Masalahnya tidak ada struk; saran memeriksa struk di email adalah solusi yang relevan."
        },
        {
          "ucapan": "How long does it take to get a transcript?",
          "pilihan": [
            "I took it during my second year, not my first.",
            "The script was written by a drama student.",
            "It's roughly two miles from the science building.",
            "About a week, unless you pay for rush service."
          ],
          "jawaban": "D",
          "pembahasan": "\"How long\" menanyakan lama proses."
        },
        {
          "ucapan": "Can I renew these library books over the phone?",
          "pilihan": [
            "Those books have really lovely covers.",
            "I phoned my parents over the weekend.",
            "The library was renovated a while ago.",
            "You can, or just do it on the website."
          ],
          "jawaban": "D",
          "pembahasan": "Ditanya boleh atau tidak; respons mengiyakan dan memberi cara lain."
        },
        {
          "ucapan": "I've been waiting in this line for half an hour.",
          "pilihan": [
            "The line on the graph goes up quite sharply.",
            "You might have better luck first thing tomorrow.",
            "Half of the class arrived late to the seminar.",
            "I'll wait to hear what you decide about it."
          ],
          "jawaban": "B",
          "pembahasan": "Keluhan antrean panjang ditanggapi dengan saran datang lebih pagi."
        }
      ]
    },
    {
      "id": "l-035",
      "tipe": "choose-response",
      "judul": "Career Fair Chatter",
      "penulis": "Claude (AI)",
      "soal": [
        {
          "ucapan": "Are you going to the career fair this afternoon?",
          "pilihan": [
            "I would, but I have a lab until five.",
            "I went home by bus this afternoon.",
            "The fair was held in my hometown.",
            "My career advisor is from Canada."
          ],
          "jawaban": "A",
          "pembahasan": "Penolakan tidak langsung: ada praktikum sampai pukul lima."
        },
        {
          "ucapan": "Your résumé looks much better than the last draft.",
          "pilihan": [
            "The last bus leaves at a quarter past ten.",
            "It looks like the weather will improve soon.",
            "Thanks. The writing tutor gave me some tips.",
            "I'll resume the experiment after the break."
          ],
          "jawaban": "C",
          "pembahasan": "Pujian dijawab dengan terima kasih dan penjelasan asal perbaikannya."
        },
        {
          "ucapan": "Did the engineering firm ever get back to you?",
          "pilihan": [
            "They offered me an interview, actually.",
            "I got back from the coast on Sunday.",
            "Engineering is on the north side of campus.",
            "No, I've never been very firm about it."
          ],
          "jawaban": "A",
          "pembahasan": "\"Get back to you\" berarti memberi balasan; responsnya menyebut tawaran wawancara."
        },
        {
          "ucapan": "I have no idea what to wear to the interview.",
          "pilihan": [
            "That idea came up in our last meeting.",
            "I wear glasses mostly when I'm reading.",
            "The interview lasted nearly forty minutes.",
            "Something simple and neat should be fine."
          ],
          "jawaban": "D",
          "pembahasan": "Kebingungan soal pakaian ditanggapi dengan saran."
        },
        {
          "ucapan": "Wasn't the application deadline yesterday?",
          "pilihan": [
            "Yesterday's lunch was surprisingly good.",
            "They pushed it back to next Monday.",
            "The line was dead, so I hung up and left.",
            "You can apply the paint with a small brush."
          ],
          "jawaban": "B",
          "pembahasan": "Respons mengoreksi asumsi: tenggatnya diundur."
        }
      ]
    },
    {
      "id": "l-036",
      "tipe": "conversation",
      "judul": "Replacing a Lost ID Card",
      "penulis": "Claude (AI)",
      "transkrip": "Woman: Hi, I think I lost my student ID somewhere on the bus yesterday.\nMan: Sorry to hear that. Have you blocked it yet? Someone could use your dining credit.\nWoman: Not yet. Can I do that here?\nMan: Yes, I'll do it right now. A new card costs fifteen dollars, and it takes about two days.\nWoman: Two days? I have an exam tomorrow, and they check IDs at the door.\nMan: In that case, I can print you a temporary paper pass with your photo on it.",
      "soal": [
        {
          "pertanyaan": "Why does the man suggest blocking the card?",
          "pilihan": [
            "The exam office needs to be informed first",
            "The bus company requires students to do so",
            "Someone else might spend the money on it",
            "A new card cannot be printed without a fee"
          ],
          "jawaban": "C",
          "pembahasan": "Ia khawatir orang lain memakai saldo makan di kartu itu."
        },
        {
          "pertanyaan": "What will the woman most likely use at her exam?",
          "pilihan": [
            "A note written by the exam supervisor",
            "A temporary pass showing her photo",
            "A receipt for the fifteen-dollar fee",
            "A new card picked up this morning"
          ],
          "jawaban": "B",
          "pembahasan": "Kartu baru butuh dua hari, sehingga ia akan memakai surat jalan sementara berfoto."
        }
      ]
    },
    {
      "id": "l-037",
      "tipe": "conversation",
      "judul": "Choosing a Statistics Elective",
      "penulis": "Claude (AI)",
      "transkrip": "Man: I can't decide between the survey design course and the data visualization one.\nWoman: I took survey design last spring. The content was useful, but there's a group project every other week.\nMan: Every other week? I'm already working twenty hours a week.\nWoman: Then visualization might suit you better. It's mostly individual assignments you can do on your own schedule.\nMan: But doesn't it require programming? I've never written any code.\nWoman: There's a free workshop the first week that covers the basics. Lots of beginners manage fine.",
      "soal": [
        {
          "pertanyaan": "What concerns the man about the survey design course?",
          "pilihan": [
            "Its content might not be useful for his major",
            "The course requires experience with programming",
            "Frequent group work may clash with his job",
            "It is offered only during the spring term"
          ],
          "jawaban": "C",
          "pembahasan": "Proyek kelompok dua minggu sekali sulit digabung dengan kerja 20 jam seminggu."
        },
        {
          "pertanyaan": "What does the woman imply about the visualization course?",
          "pilihan": [
            "He should wait a year before signing up for it",
            "Its assignments are completed in small teams",
            "Most of its students already know how to program",
            "Having no coding background need not stop him"
          ],
          "jawaban": "D",
          "pembahasan": "Ada lokakarya dasar gratis dan banyak pemula berhasil."
        }
      ]
    },
    {
      "id": "l-038",
      "tipe": "conversation",
      "judul": "Rehearsing a Class Talk",
      "penulis": "Claude (AI)",
      "transkrip": "Woman: Okay, that was my whole presentation. What did you think?\nMan: The examples were great, especially the one about the farmers' market. But you ran twelve minutes.\nWoman: Oh no. The limit's eight.\nMan: You spent almost five on the background. Most of the class already knows that from the reading.\nWoman: I guess I could cut it to a single slide.\nMan: That'd do it. And maybe end with a question, so people have something to discuss.",
      "soal": [
        {
          "pertanyaan": "What problem does the man point out?",
          "pilihan": [
            "The slides contain factual errors",
            "The ending raises too many questions",
            "The examples are hard to follow",
            "The talk is longer than allowed"
          ],
          "jawaban": "D",
          "pembahasan": "Presentasinya 12 menit padahal batasnya 8."
        },
        {
          "pertanyaan": "What will the woman probably do next?",
          "pilihan": [
            "Assign the class an additional reading",
            "Shorten the background section",
            "Ask the instructor for extra time",
            "Remove the farmers' market example"
          ],
          "jawaban": "B",
          "pembahasan": "Ia mengusulkan memangkas latar belakang menjadi satu salindia dan si pria setuju."
        }
      ]
    },
    {
      "id": "l-039",
      "tipe": "conversation",
      "judul": "Joining the Choir Midsemester",
      "penulis": "Claude (AI)",
      "transkrip": "Man: Excuse me, is it too late to join the university choir? I just transferred here.\nWoman: Not at all. We take new singers until the end of October. Have you sung in a group before?\nMan: In high school, but I can't really read music.\nWoman: That's fine. We send out recordings of each part, so you can learn by ear.\nMan: Great. Do I need to audition?\nWoman: Just a short voice check, so we know which section to put you in. Come fifteen minutes early on Thursday.",
      "soal": [
        {
          "pertanyaan": "How can the man learn the songs?",
          "pilihan": [
            "By taking a course in reading music",
            "By practicing with a private voice teacher",
            "By attending a summer rehearsal camp",
            "By listening to recordings of his part"
          ],
          "jawaban": "D",
          "pembahasan": "Paduan suara mengirim rekaman tiap bagian suara."
        },
        {
          "pertanyaan": "What is the purpose of the voice check?",
          "pilihan": [
            "To decide which section he should sing in",
            "To choose a soloist for the next concert",
            "To determine whether he will be accepted",
            "To test how well he can read written music"
          ],
          "jawaban": "A",
          "pembahasan": "Cek suara hanya untuk menentukan bagian suaranya."
        }
      ]
    },
    {
      "id": "l-040",
      "tipe": "conversation",
      "judul": "A Package Pickup Mix-up",
      "penulis": "Claude (AI)",
      "transkrip": "Woman: Hi, I got a message saying my package was here, but the locker is empty.\nMan: Let me check. What's the locker number?\nWoman: Thirty-two. The message came this morning.\nMan: Ah, I see. It was too big for that locker, so it's on the shelf behind me. The system sends the locker message automatically.\nWoman: That's a relief. It's my lab coat, and I need it at two.\nMan: Good timing, then. I just need to see your ID and have you sign here.",
      "soal": [
        {
          "pertanyaan": "Why was the locker empty?",
          "pilihan": [
            "The woman had opened the wrong locker",
            "The package had not yet been delivered",
            "Another student had collected the item",
            "The package would not fit inside it"
          ],
          "jawaban": "D",
          "pembahasan": "Paketnya terlalu besar, jadi ditaruh di rak."
        },
        {
          "pertanyaan": "What does the man ask the woman to do?",
          "pilihan": [
            "Choose a larger locker for future deliveries",
            "Reply to the message she got this morning",
            "Return after her two o'clock lab session",
            "Show identification and sign for the item"
          ],
          "jawaban": "D",
          "pembahasan": "Ia perlu melihat ID dan meminta tanda tangan."
        }
      ]
    },
    {
      "id": "l-041",
      "tipe": "announcement",
      "judul": "Composting Comes to the Dining Hall",
      "penulis": "Claude (AI)",
      "transkrip": "Good afternoon, everyone. Starting Monday, the North Dining Hall will have three bins at each exit: compost, recycling, and landfill. Food scraps and paper napkins go in the green compost bin. Please note that plastic forks do not, even the ones labeled biodegradable, because our local facility can't process them. For the first two weeks, student volunteers will stand by the bins to answer questions. Thanks for helping us cut down on waste.",
      "soal": [
        {
          "pertanyaan": "What should students NOT put in the compost bin?",
          "pilihan": [
            "Leftover vegetables from their plates",
            "Forks made of biodegradable plastic",
            "Scraps of bread from their sandwiches",
            "Used napkins made of thin paper"
          ],
          "jawaban": "B",
          "pembahasan": "Fasilitas lokal tidak bisa mengolah garpu plastik, meski berlabel biodegradable."
        },
        {
          "pertanyaan": "What will happen during the first two weeks?",
          "pilihan": [
            "Volunteers will help people at the bins",
            "The dining hall will close its side exits",
            "Students will receive reusable utensils",
            "A local facility will offer guided tours"
          ],
          "jawaban": "A",
          "pembahasan": "Relawan mahasiswa berjaga di dekat tempat sampah untuk menjawab pertanyaan."
        }
      ]
    },
    {
      "id": "l-042",
      "tipe": "announcement",
      "judul": "Planetarium Show Rescheduled",
      "penulis": "Claude (AI)",
      "transkrip": "Attention, visitors. Tonight's seven o'clock planetarium show has been moved to Saturday at the same time because our main projector needs a replacement part. Your ticket will be accepted on Saturday, so there's no need to exchange it. If you can't make it, the front desk will refund you until Friday. And since you're already here, the rooftop telescope will be open tonight at no charge, weather permitting.",
      "soal": [
        {
          "pertanyaan": "Why has the show been postponed?",
          "pilihan": [
            "Too few tickets were sold in advance",
            "A piece of equipment needs repair",
            "Cloudy weather is expected tonight",
            "The presenter is unable to attend"
          ],
          "jawaban": "B",
          "pembahasan": "Proyektor utama butuh suku cadang pengganti."
        },
        {
          "pertanyaan": "What should a ticket holder do to attend on Saturday?",
          "pilihan": [
            "Simply bring the ticket they already have",
            "Exchange the ticket at the front desk tonight",
            "Request a refund and then buy a new seat",
            "Reserve a place online before Friday"
          ],
          "jawaban": "A",
          "pembahasan": "Tiket lama tetap berlaku sehingga tidak perlu ditukar."
        }
      ]
    },
    {
      "id": "l-043",
      "tipe": "announcement",
      "judul": "River Cleanup Volunteers",
      "penulis": "Claude (AI)",
      "transkrip": "Hi, all. Before we finish class, a quick word from the Environmental Club. We're cleaning up the banks of Alder Creek this Sunday from nine to noon. Gloves and bags are provided, but wear boots or old shoes, since it'll be muddy. A van leaves from the library at eight thirty. It only seats twelve, so sign up on the sheet by the door if you want a ride.",
      "soal": [
        {
          "pertanyaan": "What are volunteers advised to do?",
          "pilihan": [
            "Bring their own gloves and bags",
            "Arrive at the creek by eight thirty",
            "Invite a friend from another class",
            "Wear footwear that can get dirty"
          ],
          "jawaban": "D",
          "pembahasan": "Disarankan memakai bot atau sepatu lama karena berlumpur."
        },
        {
          "pertanyaan": "Why should some students sign the sheet?",
          "pilihan": [
            "To reserve one of the limited van seats",
            "To order a pair of boots before Sunday",
            "To become members of the Environmental Club",
            "To receive extra credit for the course"
          ],
          "jawaban": "A",
          "pembahasan": "Van hanya muat 12 orang, jadi yang ingin menumpang harus mendaftar."
        }
      ]
    },
    {
      "id": "l-044",
      "tipe": "announcement",
      "judul": "Computer Lab Software Upgrade",
      "penulis": "Claude (AI)",
      "transkrip": "Your attention, please. The computer lab on the second floor will close early today, at four o'clock, so that staff can install new design software. Any files saved on the desktop computers will be erased during the upgrade, so move your work to your university cloud folder or a flash drive before you leave. The lab reopens tomorrow at ten, two hours later than usual. Printers in the lobby will not be affected.",
      "soal": [
        {
          "pertanyaan": "What is the main purpose of the announcement?",
          "pilihan": [
            "To introduce new printers in the lobby",
            "To report that some files have been lost",
            "To prepare users for a temporary closure",
            "To advertise a course in graphic design"
          ],
          "jawaban": "C",
          "pembahasan": "Pengumuman memberi tahu penutupan sementara dan apa yang harus dilakukan sebelumnya."
        },
        {
          "pertanyaan": "When will the lab open tomorrow?",
          "pilihan": [
            "At noon",
            "At ten o'clock",
            "At eight o'clock",
            "At four o'clock"
          ],
          "jawaban": "B",
          "pembahasan": "Lab buka pukul sepuluh, dua jam lebih lambat dari biasanya."
        }
      ]
    },
    {
      "id": "l-045",
      "tipe": "announcement",
      "judul": "Museum Gallery Tour Changes",
      "penulis": "Claude (AI)",
      "transkrip": "Welcome, everyone. Before our tour begins, please note that the textile gallery on the third floor is closed this month while new lighting is installed. Old fabrics fade easily, so the new lamps are much dimmer and give off less heat. Instead of that gallery, we'll spend extra time in the map room. Photography is welcome there, but please switch off your flash. We'll meet back here in one hour.",
      "soal": [
        {
          "pertanyaan": "Why are new lamps being installed?",
          "pilihan": [
            "To make the map room brighter than before",
            "To protect delicate fabrics from damage",
            "To help visitors take clearer photographs",
            "To lower the cost of heating the building"
          ],
          "jawaban": "B",
          "pembahasan": "Kain tua mudah pudar, sehingga dipakai lampu lebih redup dan tidak panas."
        },
        {
          "pertanyaan": "What will the group do instead of visiting the textile gallery?",
          "pilihan": [
            "Attend a talk about old photographs",
            "End the tour earlier than planned",
            "Watch the workers install the lighting",
            "Stay longer in the room with maps"
          ],
          "jawaban": "D",
          "pembahasan": "Waktu tambahan dipakai di ruang peta."
        }
      ]
    },
    {
      "id": "l-046",
      "tipe": "academic-talk",
      "judul": "Reading Climate in Tree Rings",
      "penulis": "Claude (AI)",
      "transkrip": "Today I want to show you how a tree can work like a weather diary. In places with distinct seasons, a tree usually adds one ring of wood each year. In spring, when water is plentiful, it produces large, thin-walled cells that look pale. Later in the season the cells are smaller and thicker, so they look darker. Together, the two bands make up one annual ring. Now, the width of that ring tells us something. In a dry region, a wide ring usually means a wet year, and a narrow ring means drought. Near the upper limit where trees can grow on mountains, temperature tends to matter more than rain. So researchers choose their sites carefully, depending on what they want to learn. But what about periods before the oldest living tree? Here's the clever part. The pattern of wide and narrow rings is distinctive, a bit like a barcode. We can match the inner rings of a living tree with the outer rings of an old wooden beam, and then keep going further back with even older wood. Some of these records stretch back thousands of years.",
      "soal": [
        {
          "pertanyaan": "What is the talk mainly about?",
          "pilihan": [
            "How builders once selected suitable timber for large beams",
            "Why some species of trees live longer than others",
            "How tree rings provide evidence of past conditions",
            "Why mountain forests are sensitive to drought"
          ],
          "jawaban": "C",
          "pembahasan": "Seluruh penjelasan membahas cincin pohon sebagai catatan iklim masa lalu."
        },
        {
          "pertanyaan": "According to the speaker, why does the early part of a ring look pale?",
          "pilihan": [
            "Its cells are large and have thin walls",
            "Its cells are packed tightly together",
            "It is exposed to more sunlight in spring",
            "It contains much less water than later wood"
          ],
          "jawaban": "A",
          "pembahasan": "Sel musim semi besar dan berdinding tipis sehingga tampak pucat."
        },
        {
          "pertanyaan": "What would a narrow ring in a tree from a dry region most likely indicate?",
          "pilihan": [
            "A year with heavy spring flooding",
            "A year with little rainfall",
            "An unusually long growing season",
            "A tree growing near a mountaintop"
          ],
          "jawaban": "B",
          "pembahasan": "Di daerah kering, cincin sempit biasanya berarti kekeringan."
        },
        {
          "pertanyaan": "Why does the speaker mention a barcode?",
          "pilihan": [
            "To suggest that the rings are counted by scanners",
            "To explain how samples of wood can be matched",
            "To show that every species has identical rings",
            "To describe how museums label their old beams"
          ],
          "jawaban": "B",
          "pembahasan": "Pola lebar-sempit yang khas memungkinkan pencocokan antar kayu."
        }
      ]
    },
    {
      "id": "l-047",
      "tipe": "academic-talk",
      "judul": "Sea Otters and Kelp Forests",
      "penulis": "Claude (AI)",
      "transkrip": "Let's look at an animal that has an outsized effect on its surroundings. Along parts of the North Pacific coast, there are underwater forests of kelp, a large brown seaweed. These forests shelter fish and many other creatures. Sea urchins eat kelp. Left unchecked, they can chew through the base of the plants and turn a lush forest into what ecologists call an urchin barren, basically bare rock covered in urchins. This is where sea otters come in. Otters have no thick layer of blubber, so to stay warm they have to eat a lot, roughly a quarter of their body weight every day. And sea urchins are one of their favorite foods. Where otters are present, urchin numbers tend to stay low, and the kelp thrives. When the fur trade wiped out otters from many areas, barrens often spread. Where otters later returned, kelp frequently recovered. We call a species like this a keystone species. The term comes from architecture. A keystone is the stone at the top of an arch. It isn't the biggest stone, but if you remove it, the arch collapses.",
      "soal": [
        {
          "pertanyaan": "What is the main topic of the talk?",
          "pilihan": [
            "The influence one predator has on its ecosystem",
            "The methods used to harvest seaweed for trade",
            "The design of stone arches in coastal buildings",
            "The ways sea urchins defend themselves from attack"
          ],
          "jawaban": "A",
          "pembahasan": "Pembahasan berpusat pada pengaruh berang-berang laut terhadap ekosistem kelp."
        },
        {
          "pertanyaan": "Why do sea otters need to eat so much?",
          "pilihan": [
            "They must store food for the winter",
            "Their usual prey contains little water",
            "They lack blubber to keep them warm",
            "They swim very long distances each day"
          ],
          "jawaban": "C",
          "pembahasan": "Tanpa lapisan lemak tebal, mereka harus banyak makan agar tetap hangat."
        },
        {
          "pertanyaan": "What is an urchin barren?",
          "pilihan": [
            "A sheltered spot where urchins lay their eggs",
            "A rocky area where the kelp has been eaten away",
            "A dense forest in which few urchins can survive",
            "A stretch of coast where otters cannot hunt"
          ],
          "jawaban": "B",
          "pembahasan": "Urchin barren adalah batuan gundul penuh bulu babi setelah kelp habis."
        },
        {
          "pertanyaan": "Why does the speaker mention an arch?",
          "pilihan": [
            "To describe the rocks where sea otters often rest",
            "To compare the shape of kelp with a stone structure",
            "To show that the largest animals usually matter the most",
            "To explain where the term keystone species comes from"
          ],
          "jawaban": "D",
          "pembahasan": "Lengkungan dipakai untuk menjelaskan asal istilah keystone."
        }
      ]
    },
    {
      "id": "l-048",
      "tipe": "academic-talk",
      "judul": "The Problem of Longitude",
      "penulis": "Claude (AI)",
      "transkrip": "Imagine you're a sailor in the early 1700s, somewhere in the middle of the ocean. Finding your latitude, how far north or south you are, is fairly easy. You can measure the height of the noon sun or of certain stars. Longitude, your east-west position, is much harder. Here's why. The Earth turns fifteen degrees every hour. So if you know the time at your home port, and you know the local time where you are, the difference tells you how far east or west you've traveled. Local time you can get from the sun. The trouble was keeping track of home time. Pendulum clocks, the most accurate of the day, were useless on a rolling ship, and changes in temperature made metal parts expand and contract. In 1714, the British government offered a large prize for a solution. Many experts expected the answer to come from astronomy, from tracking the Moon against the stars. But a self-taught clockmaker named John Harrison took another route. After decades of work, he built a timekeeper, not much bigger than a large pocket watch, that stayed remarkably accurate on a voyage to Jamaica.",
      "soal": [
        {
          "pertanyaan": "What is the talk mainly about?",
          "pilihan": [
            "The history of astronomy in the British government",
            "The reasons sailors stopped observing the stars",
            "The effort to determine a ship's east-west position",
            "The discovery of new sea routes to the Caribbean"
          ],
          "jawaban": "C",
          "pembahasan": "Pembicara membahas masalah menentukan bujur di laut dan solusinya."
        },
        {
          "pertanyaan": "What information is needed to calculate longitude by the method described?",
          "pilihan": [
            "The positions of two ports on the same latitude",
            "The temperature at sea and the date of departure",
            "The local time and the time at a known place",
            "The height of the noon sun and the ship's speed"
          ],
          "jawaban": "C",
          "pembahasan": "Selisih waktu lokal dan waktu pelabuhan asal menunjukkan bujur."
        },
        {
          "pertanyaan": "Why were pendulum clocks unsuitable for ships?",
          "pilihan": [
            "The motion of the vessel disturbed them",
            "Their faces were hard to read in the dark",
            "They could not be set to local time at noon",
            "They were too expensive for most captains"
          ],
          "jawaban": "A",
          "pembahasan": "Jam pendulum tidak berfungsi di kapal yang bergoyang."
        },
        {
          "pertanyaan": "What does the speaker suggest about Harrison's solution?",
          "pilihan": [
            "It differed from what many experts had anticipated",
            "It copied a design already used by astronomers",
            "It was completed shortly after the prize was announced",
            "It relied mainly on careful observation of the Moon"
          ],
          "jawaban": "A",
          "pembahasan": "Banyak ahli mengira jawabannya dari astronomi, tetapi Harrison memakai jam."
        }
      ]
    },
    {
      "id": "l-049",
      "tipe": "academic-talk",
      "judul": "Why the Sky Looks Blue",
      "penulis": "Claude (AI)",
      "transkrip": "Here's a question that sounds childish but involves some nice physics: why is the sky blue? Sunlight looks white, but it's really a mixture of colors, each with its own wavelength. Red light has a relatively long wavelength, and blue light a shorter one. As sunlight passes through the atmosphere, it runs into gas molecules, mostly nitrogen and oxygen, that are far smaller than the wavelength of light. These molecules scatter the light in all directions, but they don't treat every color equally. Shorter wavelengths are scattered much more strongly. So when you look at a part of the sky away from the sun, what reaches your eyes is mostly scattered light, rich in blue. You might ask, violet has an even shorter wavelength, so why isn't the sky violet? Partly because sunlight contains less violet than blue, and partly because our eyes are less sensitive to it. Now think about sunset. The sun is low, so its light travels through much more air to reach you. Much of the blue gets scattered out of the direct path along the way, leaving the reds and oranges.",
      "soal": [
        {
          "pertanyaan": "What does the speaker mainly explain?",
          "pilihan": [
            "Why human eyes cannot detect certain kinds of light",
            "How the sun is able to produce light of different wavelengths",
            "How the atmosphere affects the colors we see in the sky",
            "Why the gases in the air have changed over time"
          ],
          "jawaban": "C",
          "pembahasan": "Fokusnya hamburan cahaya oleh atmosfer yang menentukan warna langit."
        },
        {
          "pertanyaan": "According to the talk, which light is scattered most strongly by air molecules?",
          "pilihan": [
            "Light with longer wavelengths",
            "Light with shorter wavelengths",
            "Light coming from a low sun",
            "Light that appears white to us"
          ],
          "jawaban": "B",
          "pembahasan": "Panjang gelombang pendek dihamburkan jauh lebih kuat."
        },
        {
          "pertanyaan": "What is one reason the sky does not look violet?",
          "pilihan": [
            "Nitrogen absorbs all violet light from the sun",
            "Violet light is not scattered by gas molecules",
            "Our eyes respond weakly to that color",
            "Violet has a longer wavelength than blue does"
          ],
          "jawaban": "C",
          "pembahasan": "Mata kurang peka terhadap ungu dan sinar matahari mengandung lebih sedikit ungu."
        },
        {
          "pertanyaan": "Why does the sun often appear red or orange at sunset?",
          "pilihan": [
            "Its light crosses more air, losing much of the blue",
            "Cooler evening air contains fewer gas molecules",
            "The sun itself gives off much more red light in the evening",
            "The molecules stop scattering light when it is low"
          ],
          "jawaban": "A",
          "pembahasan": "Jalur lebih panjang membuat biru terhambur keluar, menyisakan merah dan jingga."
        }
      ]
    },
    {
      "id": "l-050",
      "tipe": "academic-talk",
      "judul": "From Mold to Medicine",
      "penulis": "Claude (AI)",
      "transkrip": "We often tell the story of penicillin as a lucky accident, and luck certainly played a part. In 1928, Alexander Fleming returned from a holiday to his laboratory in London and noticed something odd. One of his dishes of bacteria had been contaminated by a mold, and around the mold was a clear zone where the bacteria had not survived. Fleming concluded that the mold was releasing a substance that harmed them, and he named it penicillin. But here's the part people tend to skip. Noticing the effect was one thing; making a usable medicine was another. The substance was unstable and very hard to produce in any quantity, and Fleming didn't get far with purifying it. About ten years later, a team at Oxford led by Howard Florey and Ernst Chain took up the problem. They worked out how to extract and concentrate it, and showed that it could treat infections in mice and then in people. Even then, supply was tiny. It took large-scale fermentation methods, developed largely in the United States during the Second World War, to make enough for thousands of patients. So discovery was only the beginning.",
      "soal": [
        {
          "pertanyaan": "What is the speaker's main point?",
          "pilihan": [
            "Wartime conditions usually slow down medical research",
            "Most of our important medicines are found entirely by accident",
            "Turning a discovery into a treatment took much further work",
            "Fleming deserves no credit for the drug's development"
          ],
          "jawaban": "C",
          "pembahasan": "Penekanannya: penemuan saja tidak cukup; butuh pemurnian dan produksi massal."
        },
        {
          "pertanyaan": "What did Fleming observe on one of his dishes?",
          "pilihan": [
            "A new type of bacteria that produced a mold",
            "An area around a mold where bacteria had died",
            "A mold that was being destroyed by bacteria",
            "Bacteria growing faster than usual near a mold"
          ],
          "jawaban": "B",
          "pembahasan": "Ada zona bening di sekitar jamur tempat bakteri tidak bertahan."
        },
        {
          "pertanyaan": "What did the Oxford team contribute?",
          "pilihan": [
            "The first description of the mold's effect",
            "A method of growing bacteria without contamination",
            "A way to extract and concentrate the substance",
            "A fermentation industry in the United States"
          ],
          "jawaban": "C",
          "pembahasan": "Tim Florey dan Chain menemukan cara mengekstrak dan memekatkannya."
        },
        {
          "pertanyaan": "Why does the speaker mention large-scale fermentation?",
          "pilihan": [
            "To show why penicillin was unstable in the laboratory",
            "To explain how supplies became sufficient for many patients",
            "To argue that the early Oxford experiments had largely failed",
            "To describe how Fleming first noticed the mold"
          ],
          "jawaban": "B",
          "pembahasan": "Fermentasi skala besar membuat pasokan cukup untuk ribuan pasien."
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

    {
      id: "w-009",
      tipe: "build-sentence",
      judul: "Academic Advising & Courses",
      penulis: "TOEFL Bareng",
      kalimat: [
        {
          awal: "Are you taking Dr. Gomez's seminar this semester?",
          jawaban: "I wanted to, / but / it was already full / when / I tried to register."
        },
        {
          awal: "I'm worried my draft doesn't meet the word count.",
          jawaban: "If I were you, / I / would expand / the discussion section / with another example."
        },
        {
          awal: "Has the department announced the scholarship finalists?",
          jawaban: "Not yet, / though / they are supposed / to send out emails / by Friday afternoon."
        },
        {
          awal: "I missed the review session yesterday evening.",
          jawaban: "Do you want / me / to share / the summary sheet / that the TA handed out?"
        },
        {
          awal: "Why was the chemistry lab rescheduled?",
          jawaban: "Because / the ventilation system / in the main wing / needed / urgent repairs."
        }
      ]
    },
    {
      id: "w-010",
      tipe: "build-sentence",
      judul: "Workplace & Internship Scenarios",
      penulis: "TOEFL Bareng",
      kalimat: [
        {
          awal: "Could you send me the quarterly spreadsheet before noon?",
          jawaban: "I'll forward it / as soon as / I finish / double-checking / the final figures."
        },
        {
          awal: "What did the manager think of your proposal?",
          jawaban: "She liked / the overall concept, / although / she asked us / to trim the budget."
        },
        {
          awal: "Are we holding the client meeting in person or online?",
          jawaban: "Since / two of their engineers / are traveling, / we're switching / to a video call."
        },
        {
          awal: "I didn't realize the onboarding workshop was mandatory.",
          jawaban: "Neither did I / until / human resources / sent out / a reminder this morning."
        },
        {
          awal: "Thanks for organizing all those survey responses.",
          jawaban: "It actually / took less time / than / I had expected / it would."
        }
      ]
    },
    {
      id: "w-011",
      tipe: "build-sentence",
      judul: "Research & Campus Life",
      penulis: "TOEFL Bareng",
      kalimat: [
        {
          awal: "Where did you find those census records from 1950?",
          jawaban: "They were / archived online / by / the national library / a few years ago."
        },
        {
          awal: "The campus shuttle seems even slower this week.",
          jawaban: "That's probably / because / the main entrance road / is still / under construction."
        },
        {
          awal: "Would you rather study in the café or the quiet lounge?",
          jawaban: "I'd prefer / the quiet lounge / so that / we can / actually concentrate."
        },
        {
          awal: "I heard the guest lecture was completely packed.",
          jawaban: "By the time / I got there, / there weren't / any empty seats / left."
        },
        {
          awal: "How long have you been volunteering at the shelter?",
          jawaban: "Ever since / I transferred / to this university / last autumn."
        }
      ]
    },
    {
      id: "w-012",
      tipe: "email",
      judul: "Requesting Feedback on a Research Proposal",
      penulis: "TOEFL Bareng",
      situasi: "You are applying for a university undergraduate research grant. The application deadline is ten days away, and you would like your faculty mentor to review the methodology section of your proposal before you submit it.",
      kepada: "Dr. Hannah Brooks, Department of Biology",
      subjek: "Feedback request: Undergraduate Research Grant proposal",
      poin: ["Briefly summarize the focus of your proposed project.", "Explain specifically which section you want feedback on and why.", "Suggest a flexible time to meet or ask when her comments would be available."],
      waktuMenit: 7
    },
    {
      id: "w-013",
      tipe: "email",
      judul: "Rescheduling a Job Interview",
      penulis: "TOEFL Bareng",
      situasi: "You were invited to an interview for a part-time campus research assistant position next Wednesday at 2:00 p.m. However, your academic department just moved a mandatory midterm exam to that exact time.",
      kepada: "Mr. Carlos Rivera, Hiring Coordinator",
      subjek: "Request to reschedule Wednesday's interview",
      poin: ["Express appreciation for the interview invitation.", "Explain the scheduling conflict clearly and politely.", "Offer two or three alternative days and times when you are available."],
      waktuMenit: 7
    },
    {
      id: "w-014",
      tipe: "email",
      judul: "Reporting Noise Disruptions in a Study Hall",
      penulis: "TOEFL Bareng",
      situasi: "You regularly study in the designated quiet zone on the fourth floor of the campus library. Over the past week, maintenance equipment and frequent phone calls near the hallway have made it difficult to concentrate, especially during evenings.",
      kepada: "Library Facilities & Operations Team",
      subjek: "Noise issues on the fourth-floor quiet zone",
      poin: ["Identify when and where the disruption has been occurring.", "Explain how the noise affects students using the space.", "Suggest a practical step the library could take to improve the situation."],
      waktuMenit: 7
    },
    {
      id: "w-015",
      tipe: "discussion",
      judul: "Should AI Writing Assistants Be Permitted in University Essays?",
      penulis: "TOEFL Bareng",
      pertanyaanDosen: "Universities are debating how to handle AI writing tools that can outline essays, revise grammar, and generate full paragraphs. Should students be allowed to use these tools on graded academic writing assignments? Explain your view with specific reasons.",
      diskusi: [
        {
          nama: "Elena",
          pendapat: "I believe limited use should be allowed, especially for grammar checks and brainstorming. Graduates will use these tools in modern workplaces anyway, so teaching students how to evaluate and cite them responsibly is better than banning them outright."
        },
        {
          nama: "Marcus",
          pendapat: "I disagree. Writing is how students actually learn to organize complex arguments and think critically. If software handles the structure and phrasing for them, students lose the core intellectual skill the assignment is meant to build."
        }
      ],
      waktuMenit: 10,
      minKata: 100
    },
    {
      id: "w-016",
      tipe: "discussion",
      judul: "Should Cities Ban Single-Use Plastics Immediately?",
      penulis: "TOEFL Bareng",
      pertanyaanDosen: "Some city governments have passed bans on single-use plastic bags, cups, and utensils, while others prefer voluntary recycling incentives. Is an outright ban the most effective policy for reducing urban plastic waste? Why or why not?",
      diskusi: [
        {
          nama: "Priya",
          pendapat: "Direct bans work far better than voluntary programs because they change behavior overnight. After my hometown banned plastic bags, residents quickly adapted to reusable totes, and litter along local rivers dropped noticeably within a year."
        },
        {
          nama: "Tom",
          pendapat: "While bans sound decisive, some substitutes like heavy paper bags require significant water and energy to manufacture. A small fee on single-use items paired with better waste sorting might reduce overall environmental harm more fairly, especially for small food vendors."
        }
      ],
      waktuMenit: 10,
      minKata: 100
    },
    {
      id: "w-017",
      tipe: "discussion",
      judul: "Is Remote Work Better Than In-Office Work for New Graduates?",
      penulis: "TOEFL Bareng",
      pertanyaanDosen: "Many employers now offer entry-level positions that are fully remote, while others require recent graduates to work in person several days a week. Which environment is more beneficial for someone just starting a career?",
      diskusi: [
        {
          nama: "Nadia",
          pendapat: "Working remotely offers tremendous flexibility and eliminates costly commutes, which helps young professionals save money and manage stress. As long as managers schedule regular video check-ins, new hires can still learn quickly and deliver strong results."
        },
        {
          nama: "Kevin",
          pendapat: "Early in a career, nothing really replaces being in the same room as experienced colleagues. Informal conversations by the desk teach unwritten workplace habits and lead to mentorship opportunities that rarely happen over scheduled chat messages."
        }
      ],
      waktuMenit: 10,
      minKata: 100
    },
    {
      id: "w-018",
      tipe: "discussion",
      judul: "Should Museums Charge Admission Fees?",
      penulis: "TOEFL Bareng",
      pertanyaanDosen: "Public museums face rising conservation and staffing costs. Should government-funded museums remain completely free to visitors, or should they charge modest admission fees to maintain quality and expand exhibits?",
      diskusi: [
        {
          nama: "Sofia",
          pendapat: "Keeping museums free ensures that art, science, and history remain accessible to everyone regardless of income. Even a modest ticket price can discourage families or students who might otherwise visit frequently and learn from the collections."
        },
        {
          nama: "David",
          pendapat: "A tiered fee system makes more sense. Charging tourists and higher-income visitors while offering free entry to students, seniors, and local residents on designated days gives museums reliable funding without locking out the community."
        }
      ],
      waktuMenit: 10,
      minKata: 100
    },

    {
      id: "w-019",
      tipe: "build-sentence",
      judul: "Seminars, Deadlines & Feedback",
      penulis: "TOEFL Bareng",
      kalimat: [
        {
          awal: "I didn't realize the reading quiz counted toward our final grade.",
          jawaban: "Neither did I, / otherwise / I would have / studied / much more carefully."
        },
        {
          awal: "Did Dr. Chen approve your thesis topic yet?",
          jawaban: "Not until / I narrow / the focus / to a specific / five-year period."
        },
        {
          awal: "The revised manuscript looks much clearer now.",
          jawaban: "Spending / an extra hour / reorganizing / the main arguments / really paid off."
        },
        {
          awal: "Why didn't you apply for the summer fellowship?",
          jawaban: "Had I known / the deadline / was extended, / I definitely / would have applied."
        },
        {
          awal: "Where can I check the peer-review rubric?",
          jawaban: "It is posted / directly under / the Week Six tab / on the course portal."
        }
      ]
    },
    {
      id: "w-020",
      tipe: "build-sentence",
      judul: "Professional Projects & Coordination",
      penulis: "TOEFL Bareng",
      kalimat: [
        {
          awal: "Should we finalize the presentation slides this afternoon?",
          jawaban: "Let's wait / until / the analytics team / sends over / the updated charts."
        },
        {
          awal: "Were many clients able to attend the product webinar?",
          jawaban: "Twice as many / registered / as / we had originally / anticipated."
        },
        {
          awal: "Do you mind taking notes during tomorrow's strategy call?",
          jawaban: "Not at all, / provided that / someone else / handles / the follow-up email."
        },
        {
          awal: "Why was the software launch postponed again?",
          jawaban: "Due to / a minor bug / discovered / during the final / security review."
        },
        {
          awal: "The regional manager asked for an earlier status update.",
          jawaban: "Could you / summarize / our weekly progress / in a short paragraph / before noon?"
        }
      ]
    },
    {
      id: "w-021",
      tipe: "build-sentence",
      judul: "Travel, Housing & Everyday Logistics",
      penulis: "TOEFL Bareng",
      kalimat: [
        {
          awal: "The train tickets for Friday evening are nearly sold out.",
          jawaban: "In that case, / we'd better / book / the earlier departure / right away."
        },
        {
          awal: "Did you remember to turn in the maintenance request?",
          jawaban: "I submitted it / online / right after / I noticed / the leak yesterday."
        },
        {
          awal: "Are you still moving into the apartment near the park?",
          jawaban: "Only if / the landlord / agrees to / lower the deposit / slightly."
        },
        {
          awal: "That café near the museum was surprisingly quiet.",
          jawaban: "It's usually / much less crowded / on weekdays / than / on Saturday mornings."
        },
        {
          awal: "Have you figured out how to reach the airport before dawn?",
          jawaban: "I'm thinking of / sharing a ride / with two classmates / taking the same flight."
        }
      ]
    },
    {
      id: "w-022",
      tipe: "email",
      judul: "Appealing an Attendance Penalty",
      penulis: "TOEFL Bareng",
      situasi: "Your online gradebook shows an unexcused absence penalty for last Thursday's lab, even though you had informed your teaching assistant ahead of time about a documented family emergency and submitted the lab worksheet online.",
      kepada: "Professor Martin, Department of Physics",
      subjek: "Inquiry regarding Thursday's lab attendance record",
      poin: ["Politely point out the discrepancy in the online gradebook.", "Briefly explain your prior communication and documentation.", "Ask what step is needed to update the attendance record."],
      waktuMenit: 7
    },
    {
      id: "w-023",
      tipe: "email",
      judul: "Proposing a Joint Student Workshop",
      penulis: "TOEFL Bareng",
      situasi: "You are president of the campus Data Science Club. You would like to co-host a beginner-friendly workshop on data visualization with the Economics Society next month, using their seminar room and sharing promotional costs.",
      kepada: "President, Economics Society",
      subjek: "Proposal for a joint data visualization workshop",
      poin: ["Introduce the workshop idea and explain why it benefits both clubs.", "Outline how tasks or resources could be shared.", "Suggest a short meeting next week to discuss details."],
      waktuMenit: 7
    },
    {
      id: "w-024",
      tipe: "email",
      judul: "Requesting Archival Image Permission",
      penulis: "TOEFL Bareng",
      situasi: "While preparing an academic poster for a university conference, you would like to include two digitized nineteenth-century maps from a city museum's online archive. You need confirmation of permission and preferred citation format.",
      kepada: "Digital Collections Office, City Heritage Museum",
      subjek: "Permission request: nineteenth-century maps for student conference poster",
      poin: ["Identify the specific purpose and audience of your poster.", "Ask about licensing requirements or permission procedures.", "Request the exact credit line or citation format the museum prefers."],
      waktuMenit: 7
    },
    {
      id: "w-025",
      tipe: "discussion",
      judul: "Should Internships Always Be Paid?",
      penulis: "TOEFL Bareng",
      pertanyaanDosen: "Some companies and nonprofits still offer unpaid internships in exchange for academic credit and work experience. Should governments prohibit unpaid internships entirely, or should organizations be allowed to keep offering them?",
      diskusi: [
        {
          nama: "Hannah",
          pendapat: "Unpaid internships reinforce inequality because only students with financial support from their families can afford to work for free. Requiring fair compensation ensures talented applicants from every background can access career-building opportunities."
        },
        {
          nama: "Owen",
          pendapat: "I see the fairness issue, yet strict bans could eliminate valuable placements at small charities and research labs with tight budgets. Perhaps universities could offer stipends for nonprofit internships instead of shutting those programs down."
        }
      ],
      waktuMenit: 10,
      minKata: 100
    },
    {
      id: "w-026",
      tipe: "discussion",
      judul: "Should Major Cities Adopt Congestion Pricing?",
      penulis: "TOEFL Bareng",
      pertanyaanDosen: "To curb rush-hour traffic and air pollution, several cities charge drivers a fee to enter busy downtown districts during peak hours. Do the benefits of congestion pricing outweigh its drawbacks for urban residents?",
      diskusi: [
        {
          nama: "Liam",
          pendapat: "Overall, the benefits clearly win. Cities that introduced peak-hour tolls saw noticeably faster bus commutes, cleaner air, and fewer collisions. Funneling the fee revenue straight into public transit makes getting around easier for everyone."
        },
        {
          nama: "Mei",
          pendapat: "The policy is only fair if reliable alternatives exist first. In cities with weak suburban rail links, congestion fees effectively act as a flat tax on nurses, teachers, and retail workers who cannot afford to live near downtown."
        }
      ],
      waktuMenit: 10,
      minKata: 100
    },
    {
      id: "w-027",
      tipe: "discussion",
      judul: "Should Publicly Funded Research Be Free to Read?",
      penulis: "TOEFL Bareng",
      pertanyaanDosen: "Many scientific studies funded by taxpayers are published inside expensive subscription journals. Should all publicly funded research be mandated to appear in free open-access formats immediately upon publication?",
      diskusi: [
        {
          nama: "Clara",
          pendapat: "Definitely. Taxpayers already funded the experiments, so doctors, teachers, small companies, and students worldwide should not face paywalls to read the results. Open access accelerates innovation and makes science more transparent."
        },
        {
          nama: "Raj",
          pendapat: "While free access is ideal, rigorous peer review, fact-checking, and digital archiving still cost money. If subscription fees disappear overnight without alternative funding, publishers may shift steep processing fees onto individual researchers instead."
        }
      ],
      waktuMenit: 10,
      minKata: 100
    },
    {
      id: "w-028",
      tipe: "discussion",
      judul: "Should Class Participation Count Toward Final Grades?",
      penulis: "TOEFL Bareng",
      pertanyaanDosen: "In many university seminars, speaking up during class discussions accounts for 15 to 25 percent of the course grade. Is grading participation fair and effective, or should final marks rely solely on written work and exams?",
      diskusi: [
        {
          nama: "Zoe",
          pendapat: "Participation points reward students who come prepared and push the whole class to think actively. Still, instructors should recognize thoughtful contributions in small groups or online forums—not just whoever talks the loudest."
        },
        {
          nama: "Samuel",
          pendapat: "I believe grades should reflect mastery of the material rather than personality. Introverted students or non-native English speakers often understand lectures deeply yet hesitate to interrupt fast-moving debates, putting them at an unfair disadvantage."
        }
      ],
      waktuMenit: 10,
      minKata: 100
    },
    {
      "id": "w-029",
      "tipe": "build-sentence",
      "judul": "Printing and Copy Services",
      "penulis": "Claude (AI)",
      "kalimat": [
        {
          "awal": "The printer on the second floor isn't working.",
          "jawaban": "Have you / tried / the one / next to / the computer lab?"
        },
        {
          "awal": "I need forty copies of this handout by noon.",
          "jawaban": "The copy center / can / have them / ready / if you / order now."
        },
        {
          "awal": "Why did my poster come out so blurry?",
          "jawaban": "The image / you used / was / too small / to be / enlarged."
        },
        {
          "awal": "I've run out of printing credit again.",
          "jawaban": "Do you know / how / students / can / add / more?"
        },
        {
          "awal": "Was the binding service worth the extra money?",
          "jawaban": "Not only / did it / look professional, / but it / also / kept / the pages secure."
        }
      ]
    },
    {
      "id": "w-030",
      "tipe": "build-sentence",
      "judul": "Joining a Campus Club",
      "penulis": "Claude (AI)",
      "kalimat": [
        {
          "awal": "I heard you joined the photography club.",
          "jawaban": "Yes, / and / the members / have / taught me / a lot."
        },
        {
          "awal": "Is it too late to sign up for the chess club?",
          "jawaban": "I don't think / they / would / turn anyone away / at this point."
        },
        {
          "awal": "What happens at the first debate meeting?",
          "jawaban": "New members / are / asked / to introduce / themselves / to the group."
        },
        {
          "awal": "Why did Marco stop coming to rehearsals?",
          "jawaban": "He told me / that / his work schedule / had become / too demanding."
        },
        {
          "awal": "The hiking club canceled its trip.",
          "jawaban": "Had / more people / signed up, / the organizers / would have / rented / a bus."
        }
      ]
    },
    {
      "id": "w-031",
      "tipe": "build-sentence",
      "judul": "At the Student Health Center",
      "penulis": "Claude (AI)",
      "kalimat": [
        {
          "awal": "I've had a headache since this morning.",
          "jawaban": "Why don't you / see / the nurse / before / your next class?"
        },
        {
          "awal": "Do I need an appointment for a flu shot?",
          "jawaban": "No, / you can / just walk in and ask / for one."
        },
        {
          "awal": "How long did you have to wait?",
          "jawaban": "The receptionist / said / it would be / ten minutes, / but it / was / nearly an hour."
        },
        {
          "awal": "Did the doctor give you any advice?",
          "jawaban": "She suggested / that / I / get / more sleep."
        },
        {
          "awal": "I forgot to bring my insurance card.",
          "jawaban": "As long as / your information / is / on file, / there shouldn't / be / a problem."
        }
      ]
    },
    {
      "id": "w-032",
      "tipe": "build-sentence",
      "judul": "Sharing an Apartment",
      "penulis": "Claude (AI)",
      "kalimat": [
        {
          "awal": "The kitchen is a mess again.",
          "jawaban": "Whose turn / is it / to / wash / the dishes?"
        },
        {
          "awal": "Our internet bill went up this month.",
          "jawaban": "Has anyone / called / the company / to find out / what / caused / the increase?"
        },
        {
          "awal": "I'm going to have some friends over on Friday.",
          "jawaban": "Could you / let / the rest of us / know / what time / they'll arrive?"
        },
        {
          "awal": "The landlord is coming to inspect the windows.",
          "jawaban": "I wish / he / had / given / us / more notice."
        },
        {
          "awal": "Why is the heating turned off?",
          "jawaban": "The last person / to leave / must have / assumed / that / nobody / was home."
        }
      ]
    },
    {
      "id": "w-033",
      "tipe": "build-sentence",
      "judul": "Preparing a Class Presentation",
      "penulis": "Claude (AI)",
      "kalimat": [
        {
          "awal": "Are you nervous about tomorrow's presentation?",
          "jawaban": "A little, / but / I've / practiced / it / several times."
        },
        {
          "awal": "Which part should I present?",
          "jawaban": "How about / taking / the section / that / deals with / our survey results?"
        },
        {
          "awal": "Our slides have too much text.",
          "jawaban": "Let's / replace / some of / the paragraphs / with / simple charts."
        },
        {
          "awal": "What did the instructor say about our outline?",
          "jawaban": "He wanted to know / why / we / had left out / the opposing view."
        },
        {
          "awal": "Jin still hasn't sent us the data.",
          "jawaban": "Unless / it arrives / by tonight, / we'll have no choice / but to / use / last year's figures."
        }
      ]
    },
    {
      "id": "w-034",
      "tipe": "build-sentence",
      "judul": "Dining Hall Conversations",
      "penulis": "Claude (AI)",
      "kalimat": [
        {
          "awal": "The line at the dining hall is really long.",
          "jawaban": "Would you / rather / get / a sandwich / from / the café?"
        },
        {
          "awal": "Have you tried the new vegetarian menu?",
          "jawaban": "I have, / and / it's / much better / than / I thought / it would be."
        },
        {
          "awal": "Why is the dining hall closing early today?",
          "jawaban": "The staff / need / time / to set up / for / the alumni dinner."
        },
        {
          "awal": "Can I use my meal card at the snack bar?",
          "jawaban": "You'd better / ask / the cashier / whether / it's / accepted / there."
        },
        {
          "awal": "They've stopped serving breakfast on weekends.",
          "jawaban": "What / surprises me / is that / no one / was / consulted / beforehand."
        }
      ]
    },
    {
      "id": "w-035",
      "tipe": "build-sentence",
      "judul": "Internship Interviews",
      "penulis": "Claude (AI)",
      "kalimat": [
        {
          "awal": "I have my first interview on Monday.",
          "jawaban": "Make sure / you / arrive / a few minutes / early."
        },
        {
          "awal": "What did they ask you about?",
          "jawaban": "They were / mostly interested / in / the projects / I had / worked on."
        },
        {
          "awal": "Have you heard back from the design firm?",
          "jawaban": "Not yet, / although / they / promised / to contact / me / by Friday."
        },
        {
          "awal": "Should I send a thank-you note afterward?",
          "jawaban": "It's / a simple way / to show / that / you / value / their time."
        },
        {
          "awal": "How did you prepare for such difficult questions?",
          "jawaban": "Rather than / memorizing / every answer, / I focused on / examples / that / I could adapt."
        }
      ]
    },
    {
      "id": "w-036",
      "tipe": "build-sentence",
      "judul": "Field Trips and Lab Work",
      "penulis": "Claude (AI)",
      "kalimat": [
        {
          "awal": "I can't go on the geology field trip.",
          "jawaban": "Have you / told / the professor / why / you can't / make it?"
        },
        {
          "awal": "What should we bring to the river site?",
          "jawaban": "We were / advised / to wear / boots / that / can get / muddy."
        },
        {
          "awal": "Our experiment gave a strange result.",
          "jawaban": "Do you think / the sample / could have / been / contaminated?"
        },
        {
          "awal": "When will the lab reports be returned?",
          "jawaban": "The assistant / didn't say / how long / it would take / to grade them."
        },
        {
          "awal": "Why are we repeating the measurements?",
          "jawaban": "Only by / doing so / can we / be certain / that / the first reading / wasn't an error."
        }
      ]
    },
    {
      "id": "w-037",
      "tipe": "email",
      "judul": "A Notebook Left in a Lecture Hall",
      "penulis": "Claude (AI)",
      "situasi": "You left a notebook in a lecture hall after your afternoon class yesterday. It contains all of your notes for an exam next week. When you went back, it was no longer there.",
      "kepada": "Ms. Rivera, Building Coordinator",
      "subjek": "Lost notebook in Lecture Hall B",
      "poin": [
        "Describe the notebook so that it can be identified.",
        "Explain when and where you last had it.",
        "Ask what you can do to get it back."
      ],
      "waktuMenit": 7
    },
    {
      "id": "w-038",
      "tipe": "email",
      "judul": "A Double Charge on a Gym Membership",
      "penulis": "Claude (AI)",
      "situasi": "You pay a monthly fee for a membership at a local fitness center. When you checked your bank statement, you saw that you had been charged twice this month.",
      "kepada": "Billing Office, Northside Fitness",
      "subjek": "Charged twice this month",
      "poin": [
        "Explain the problem with the charge.",
        "Give details that will help the office find your payments.",
        "Say how you would like the problem to be solved."
      ],
      "waktuMenit": 7
    },
    {
      "id": "w-039",
      "tipe": "email",
      "judul": "Thanking a Guest Speaker",
      "penulis": "Claude (AI)",
      "situasi": "A marine engineer, Dr. Okafor, recently gave a guest talk in one of your courses. You found the talk very interesting and would like to learn more about a career in the field.",
      "kepada": "Dr. Okafor",
      "subjek": "Thank you for your talk",
      "poin": [
        "Thank Dr. Okafor and mention one part of the talk that interested you.",
        "Explain why the field appeals to you.",
        "Ask for advice on how to prepare for this kind of career."
      ],
      "waktuMenit": 7
    },
    {
      "id": "w-040",
      "tipe": "email",
      "judul": "Trouble Within a Project Group",
      "penulis": "Claude (AI)",
      "situasi": "You are working on a four-person project for your sociology course. One member has missed the last two meetings and has not replied to messages. The project is due in two weeks.",
      "kepada": "Professor Lindgren",
      "subjek": "Concern about our group project",
      "poin": [
        "Describe the situation in your group.",
        "Explain what you and the others have already tried.",
        "Ask for advice on what to do next."
      ],
      "waktuMenit": 7
    },
    {
      "id": "w-041",
      "tipe": "email",
      "judul": "Changing a Catering Order",
      "penulis": "Claude (AI)",
      "situasi": "Your student club ordered food from a local restaurant for an event on Saturday. More people have now signed up than expected, and several of them do not eat meat.",
      "kepada": "Manager, Olive Branch Kitchen",
      "subjek": "Changes to our Saturday order",
      "poin": [
        "Remind the manager of your original order.",
        "Explain what needs to be changed and why.",
        "Ask how the changes will affect the price."
      ],
      "waktuMenit": 7
    },
    {
      "id": "w-042",
      "tipe": "email",
      "judul": "Asking a Friend to Care for Your Plants",
      "penulis": "Claude (AI)",
      "situasi": "You will be away for ten days during the winter break. You have several houseplants and would like your friend Dana, who lives nearby, to look after them.",
      "kepada": "Dana",
      "subjek": "A favor while I'm away",
      "poin": [
        "Explain why you will be away and for how long.",
        "Describe what the plants need.",
        "Suggest a way to give Dana your key and to return the favor."
      ],
      "waktuMenit": 7
    },
    {
      "id": "w-043",
      "tipe": "email",
      "judul": "Feedback on an Evening Cooking Class",
      "penulis": "Claude (AI)",
      "situasi": "You recently finished a six-week cooking class at a community center. You enjoyed it, but you often had trouble seeing the instructor's demonstrations, and you hope the center will offer a second course.",
      "kepada": "Program Director, Elm Street Community Center",
      "subjek": "Feedback on the cooking class",
      "poin": [
        "Describe what you liked about the class.",
        "Explain the problem with the demonstrations and suggest an improvement.",
        "Ask about plans for a follow-up course."
      ],
      "waktuMenit": 7
    },
    {
      "id": "w-044",
      "tipe": "discussion",
      "judul": "Should Students Take a Gap Year Before University?",
      "penulis": "Claude (AI)",
      "pertanyaanDosen": "We have been discussing paths into higher education. Some students take a year off between secondary school and university to work, travel, or volunteer. Do you think taking a gap year is a good idea for most students? Why or why not?",
      "diskusi": [
        {
          "nama": "Priya",
          "pendapat": "I think it helps many people. After twelve years of classes, students can earn some money and discover what really interests them. They are then less likely to choose a major at random."
        },
        {
          "nama": "Lucas",
          "pendapat": "I'm not convinced. A year away can break study habits, and not everyone can afford to travel or volunteer. Many would simply end up in a temporary job and start university later than their friends."
        }
      ],
      "waktuMenit": 10,
      "minKata": 100
    },
    {
      "id": "w-045",
      "tipe": "discussion",
      "judul": "Should Stores Be Required to Accept Cash?",
      "penulis": "Claude (AI)",
      "pertanyaanDosen": "Today we are looking at how technology changes everyday buying and selling. A growing number of shops accept only cards or phone payments. Should businesses be legally required to accept cash as well? Explain your view.",
      "diskusi": [
        {
          "nama": "Amara",
          "pendapat": "Yes, they should. Some people do not have a bank account, and others, including many older customers, are not comfortable with payment apps. Nobody should be turned away when buying basic things like food."
        },
        {
          "nama": "Felix",
          "pendapat": "I would leave it to the owners. Handling cash takes time and creates a risk of theft, especially for small cafés. If customers dislike a card-only rule, they can easily shop somewhere else."
        }
      ],
      "waktuMenit": 10,
      "minKata": 100
    },
    {
      "id": "w-046",
      "tipe": "discussion",
      "judul": "Should Universities Require a Foreign Language?",
      "penulis": "Claude (AI)",
      "pertanyaanDosen": "In many degree programs, students must complete courses in a second language even if it is unrelated to their major. Should universities keep this requirement, or should language study be optional?",
      "diskusi": [
        {
          "nama": "Nadia",
          "pendapat": "Keep it. Learning a language shows you how other people organize ideas, and it can open doors at work. Without a requirement, many students would never try and would not find out that they enjoy it."
        },
        {
          "nama": "Tomas",
          "pendapat": "Make it optional. Two or three introductory courses rarely lead to real ability, yet they take up space that engineering or nursing students need. Motivated learners will sign up anyway."
        }
      ],
      "waktuMenit": 10,
      "minKata": 100
    },
    {
      "id": "w-047",
      "tipe": "discussion",
      "judul": "Should Manufacturers Make Products Easier to Repair?",
      "penulis": "Claude (AI)",
      "pertanyaanDosen": "Our topic this week is consumer policy. Some lawmakers want companies to sell spare parts and design electronics that owners or independent shops can repair. Would such a law benefit society? Why or why not?",
      "diskusi": [
        {
          "nama": "Ines",
          "pendapat": "I support it. When a phone battery or a washing machine part cannot be replaced, people throw away the whole product. Repairable designs would save money and reduce electronic waste."
        },
        {
          "nama": "Kofi",
          "pendapat": "The goal is good, but the costs worry me. Devices that open easily may be bulkier or less resistant to water, and companies might raise prices. I would rather let buyers choose what matters to them."
        }
      ],
      "waktuMenit": 10,
      "minKata": 100
    },
    {
      "id": "w-048",
      "tipe": "discussion",
      "judul": "Should Secondary Schools Start Later in the Morning?",
      "penulis": "Claude (AI)",
      "pertanyaanDosen": "Researchers have found that teenagers' natural sleep schedules tend to shift later during adolescence. Some districts have therefore moved the start of the school day to a later hour. Do you think this is a good policy?",
      "diskusi": [
        {
          "nama": "Grace",
          "pendapat": "Definitely. Students who are half asleep cannot concentrate, however good the lesson is. A later start could improve attention and mood, and fewer teenagers would be rushing to school without breakfast."
        },
        {
          "nama": "Mateo",
          "pendapat": "I see problems. A later start means a later finish, which cuts into sports, part-time jobs, and family duties. Parents who leave early for work might also struggle to arrange transportation."
        }
      ],
      "waktuMenit": 10,
      "minKata": 100
    },
    {
      "id": "w-049",
      "tipe": "discussion",
      "judul": "Do Zoos Still Serve a Useful Purpose?",
      "penulis": "Claude (AI)",
      "pertanyaanDosen": "For our unit on conservation, consider the role of zoos. Supporters say they protect endangered species and educate the public, while critics question keeping wild animals in captivity. Do the benefits of modern zoos justify them?",
      "diskusi": [
        {
          "nama": "Elena",
          "pendapat": "I believe good zoos do. Breeding programs have helped return some species, such as the Arabian oryx, to the wild. Seeing a living animal also makes children care in a way that a video cannot."
        },
        {
          "nama": "Arjun",
          "pendapat": "I disagree in many cases. Large animals like elephants need far more space than most zoos can provide. The money would do more good if it went to protecting natural habitats directly."
        }
      ],
      "waktuMenit": 10,
      "minKata": 100
    },
    {
      "id": "w-050",
      "tipe": "discussion",
      "judul": "Should Group Members All Receive the Same Grade?",
      "penulis": "Claude (AI)",
      "pertanyaanDosen": "Many of my courses include team assignments. Some instructors give every member an identical grade, while others adjust individual marks according to each person's contribution. Which approach is better, and why?",
      "diskusi": [
        {
          "nama": "Sofia",
          "pendapat": "A shared grade is better. In real workplaces, a team succeeds or fails together, so members learn to help one another instead of protecting their own part. It also avoids arguments about who did more."
        },
        {
          "nama": "Daniel",
          "pendapat": "Individual adjustment is fairer. With one grade for all, a person who does almost nothing gets the same reward as the one who stays up finishing the report. That discourages hard-working students."
        }
      ],
      "waktuMenit": 10,
      "minKata": 100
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
      aksen: "North American (en-US)",
      audio: ["audio/s-001-0.mp3", "audio/s-001-1.mp3", "audio/s-001-2.mp3", "audio/s-001-3.mp3", "audio/s-001-4.mp3", "audio/s-001-5.mp3", "audio/s-001-6.mp3"],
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
      aksen: "North American (en-US)",
      audio: ["audio/s-002-0.mp3", "audio/s-002-1.mp3", "audio/s-002-2.mp3", "audio/s-002-3.mp3"],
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
      aksen: "Canadian (en-CA)",
      audio: ["audio/s-003-0.mp3", "audio/s-003-1.mp3", "audio/s-003-2.mp3", "audio/s-003-3.mp3", "audio/s-003-4.mp3", "audio/s-003-5.mp3", "audio/s-003-6.mp3"],
      situasi: "You are training to work at the campus gym. Listen to your manager and repeat each sentence exactly.",
      kalimat: ["Welcome to the campus gym.", "Lockers are next to the entrance.", "Please bring a towel to every class.", "The swimming pool closes at nine in the evening.", "Return all equipment to the racks after you finish.", "If a machine is not working, tell a staff member right away.", "New members are required to attend a short safety session before using the weight room."]
    },
    {
      id: "s-004",
      tipe: "listen-repeat",
      judul: "Working at a Campus Cafe",
      penulis: "Claude",
      aksen: "British (en-GB)",
      audio: ["audio/s-004-0.mp3", "audio/s-004-1.mp3", "audio/s-004-2.mp3", "audio/s-004-3.mp3", "audio/s-004-4.mp3", "audio/s-004-5.mp3", "audio/s-004-6.mp3"],
      situasi: "You are learning to serve customers at a campus cafe. Listen to your coworker and repeat each sentence exactly.",
      kalimat: ["Good morning, how are you?", "What can I get for you?", "Would you like that hot or iced?", "The sandwiches are in the case on your right.", "We offer a small discount if you bring your own cup.", "Your order will be ready at the counter in a few minutes.", "Please keep your receipt in case there is a problem with your order."]
    },
    {
      id: "s-005",
      tipe: "listen-repeat",
      judul: "A Visit to the Science Museum",
      penulis: "Claude",
      aksen: "Australian (en-AU)",
      audio: ["audio/s-005-0.mp3", "audio/s-005-1.mp3", "audio/s-005-2.mp3", "audio/s-005-3.mp3", "audio/s-005-4.mp3", "audio/s-005-5.mp3", "audio/s-005-6.mp3"],
      situasi: "You are preparing to lead visitors through a science museum. Listen to the guide and repeat each sentence exactly.",
      kalimat: ["The tour starts here.", "Please stay with your group.", "You may take photos without a flash.", "The planetarium show begins at half past two.", "Food and drinks are not allowed inside the exhibit halls.", "Children under ten should be accompanied by an adult at all times.", "Before we go upstairs, let me point out the model of the first steam engine."]
    },
    {
      id: "s-006",
      tipe: "interview",
      judul: "Using Technology",
      penulis: "Claude",
      aksen: "British (en-GB)",
      audio: ["audio/s-006-0.mp3", "audio/s-006-1.mp3", "audio/s-006-2.mp3", "audio/s-006-3.mp3"],
      situasi: "You have agreed to take part in a study about technology in daily life. A researcher will ask you a few questions.",
      pertanyaan: ["Thanks for joining. Which device do you use most often?", "Can you tell me about a time technology helped you solve a problem?", "Some people say smartphones make it harder to concentrate. Do you agree? Why or why not?", "Do you think schools should limit phone use during class? Why?"],
      bicara: 45
    },
    {
      id: "s-007",
      tipe: "interview",
      judul: "Life in Your City",
      penulis: "Claude",
      aksen: "Australian (en-AU)",
      audio: ["audio/s-007-0.mp3", "audio/s-007-1.mp3", "audio/s-007-2.mp3", "audio/s-007-3.mp3"],
      situasi: "You are speaking with a researcher who is studying city life. The researcher will ask you a few questions.",
      pertanyaan: ["Thank you for your time. How do you usually get around your city?", "Can you describe a place in your city that you enjoy visiting?", "Some people prefer living in a big city to living in a small town. Which do you prefer, and why?", "Should city governments spend more money on parks? Why or why not?"],
      bicara: 45
    },

    {
      id: "s-008",
      tipe: "listen-repeat",
      judul: "Campus Career Center Briefing",
      penulis: "TOEFL Bareng",
      aksen: "North American (en-US)",
      audio: ["audio/s-008-0.mp3", "audio/s-008-1.mp3", "audio/s-008-2.mp3", "audio/s-008-3.mp3", "audio/s-008-4.mp3", "audio/s-008-5.mp3", "audio/s-008-6.mp3"],
      situasi: "You are training to be a peer advisor at the university career center. Listen to your coordinator and repeat each sentence accurately.",
      kalimat: [
        "Sign in at the reception desk.",
        "Walk-in hours end at four o'clock.",
        "Please bring two printed copies of your resume.",
        "Interview practice rooms can be reserved through the student portal.",
        "Remember to follow up with employers within two days of your interview.",
        "Students applying for summer internships should attend next Wednesday's workshop on cover letters.",
        "If you need feedback on a graduate school statement, please upload a draft forty-eight hours in advance."
      ]
    },
    {
      id: "s-009",
      tipe: "listen-repeat",
      judul: "Volunteering at the Botanical Garden",
      penulis: "TOEFL Bareng",
      aksen: "New Zealand (en-NZ)",
      audio: ["audio/s-009-0.mp3", "audio/s-009-1.mp3", "audio/s-009-2.mp3", "audio/s-009-3.mp3", "audio/s-009-4.mp3", "audio/s-009-5.mp3", "audio/s-009-6.mp3"],
      situasi: "You are joining the volunteer guide team at a city botanical garden. Listen to the head horticulturist and repeat each sentence exactly.",
      kalimat: [
        "Follow the paved pathway carefully.",
        "Do not pick any flowers or leaves.",
        "The desert greenhouse stays humid all afternoon.",
        "Guided tours leave from the main gate every hour.",
        "Please remind visitors to keep strollers away from the narrow wooden bridges.",
        "Several rare orchids near the glass fountain will only remain in bloom until Friday.",
        "During extreme heat advisories, outdoor volunteer shifts are shortened and moved inside the education pavilion."
      ]
    },
    {
      id: "s-010",
      tipe: "listen-repeat",
      judul: "University Lab Orientation",
      penulis: "TOEFL Bareng",
      aksen: "British (en-GB)",
      audio: ["audio/s-010-0.mp3", "audio/s-010-1.mp3", "audio/s-010-2.mp3", "audio/s-010-3.mp3", "audio/s-010-4.mp3", "audio/s-010-5.mp3", "audio/s-010-6.mp3"],
      situasi: "You are orienting incoming biology students to the teaching laboratory. Listen to the lab manager and repeat each sentence carefully.",
      kalimat: [
        "Store backpacks inside the hallway lockers.",
        "Safety goggles are mandatory at every bench.",
        "Label all test tubes before starting the trial.",
        "Broken glassware belongs in the blue disposal container only.",
        "Make sure the microscope lamps are switched off before you unplug the cords.",
        "Students who arrive more than ten minutes late may have to reschedule for the Friday makeup session.",
        "Always rinse your hands thoroughly with soap and warm water even if you wore disposable gloves throughout the experiment."
      ]
    },
    {
      id: "s-011",
      tipe: "listen-repeat",
      judul: "Airport Shuttle & Transit Desk",
      penulis: "TOEFL Bareng",
      aksen: "Canadian (en-CA)",
      audio: ["audio/s-011-0.mp3", "audio/s-011-1.mp3", "audio/s-011-2.mp3", "audio/s-011-3.mp3", "audio/s-011-4.mp3", "audio/s-011-5.mp3", "audio/s-011-6.mp3"],
      situasi: "You are training to assist international students at the campus transit desk. Listen to the supervisor and repeat each sentence accurately.",
      kalimat: [
        "The express bus departs from Platform B.",
        "Exact fare is required when paying cash.",
        "Discounted semester passes are sold online only.",
        "Luggage racks are located near the rear doors.",
        "Passengers transferring to the regional train should keep their stamped ticket ready.",
        "Because of evening bridge repairs, the last shuttle back to the dormitories leaves at ten thirty.",
        "If severe weather delays your return flight, call the twenty-four-hour dispatch line so we can hold a seat."
      ]
    },
    {
      id: "s-012",
      tipe: "listen-repeat",
      judul: "Campus Radio Station Training",
      penulis: "TOEFL Bareng",
      aksen: "North American (en-US)",
      audio: ["audio/s-012-0.mp3", "audio/s-012-1.mp3", "audio/s-012-2.mp3", "audio/s-012-3.mp3", "audio/s-012-4.mp3", "audio/s-012-5.mp3", "audio/s-012-6.mp3"],
      situasi: "You are preparing to host your first show at the student radio station. Listen to the station producer and repeat each sentence clearly.",
      kalimat: [
        "Check the volume slider before speaking.",
        "Keep the microphone a hand's width away.",
        "Avoid tapping your pen against the desk.",
        "Always announce the station name between music segments.",
        "Please cue the next interview track while the weather report is still playing.",
        "If an unexpected silence lasts longer than five seconds, switch immediately to the backup playlist.",
        "All guest speakers must sign a standard recording release form before entering the broadcast booth for live interviews."
      ]
    },
    {
      id: "s-013",
      tipe: "interview",
      judul: "Work-Life Balance & Productivity",
      penulis: "TOEFL Bareng",
      aksen: "Canadian (en-CA)",
      audio: ["audio/s-013-0.mp3", "audio/s-013-1.mp3", "audio/s-013-2.mp3", "audio/s-013-3.mp3"],
      situasi: "You are participating in a university survey on how students and young professionals balance deadlines with personal well-being.",
      pertanyaan: [
        "Thanks for joining us. How do you usually organize your tasks during a busy week?",
        "Can you describe a recent time when taking a short break actually helped you finish a difficult task better?",
        "Some people argue that long working hours signal dedication, while others believe efficiency matters more. What is your view?",
        "Do you think employers and universities should enforce stricter rules against sending emails after hours? Why or why not?"
      ],
      bicara: 45
    },
    {
      id: "s-014",
      tipe: "interview",
      judul: "Public Spaces & Urban Living",
      penulis: "TOEFL Bareng",
      aksen: "New Zealand (en-NZ)",
      audio: ["audio/s-014-0.mp3", "audio/s-014-1.mp3", "audio/s-014-2.mp3", "audio/s-014-3.mp3"],
      situasi: "An urban planning researcher is interviewing residents about how cities design shared spaces for everyday life.",
      pertanyaan: [
        "Thank you for speaking with me. What kind of public place in your neighborhood do you visit most often?",
        "Can you recall an event or experience in a park or plaza that made you feel connected to your community?",
        "Should cities prioritize building wider roads for private cars or expanding bike lanes and pedestrian zones? Explain your reasoning.",
        "In your opinion, how can local governments keep public spaces clean and welcoming without relying only on strict fines?"
      ],
      bicara: 45
    },
    {
      id: "s-015",
      tipe: "interview",
      judul: "Language Learning & Global Communication",
      penulis: "TOEFL Bareng",
      aksen: "British (en-GB)",
      audio: ["audio/s-015-0.mp3", "audio/s-015-1.mp3", "audio/s-015-2.mp3", "audio/s-015-3.mp3"],
      situasi: "You are speaking with an education researcher investigating effective strategies for learning a second language.",
      pertanyaan: [
        "Welcome! What motivates you most to improve your English skills right now?",
        "Can you describe a method or routine that helped you learn new vocabulary more naturally?",
        "With accurate translation apps becoming widely available, do you still think learning foreign languages is essential? Why or why not?",
        "Do you believe universities should offer more courses taught in a second language to prepare students for international careers?"
      ],
      bicara: 45
    },
    {
      id: "s-016",
      tipe: "interview",
      judul: "News Consumption & Digital Media",
      penulis: "TOEFL Bareng",
      aksen: "North American (en-US)",
      audio: ["audio/s-016-0.mp3", "audio/s-016-1.mp3", "audio/s-016-2.mp3", "audio/s-016-3.mp3"],
      situasi: "A media studies researcher is asking young adults how they stay informed about current events.",
      pertanyaan: [
        "Thanks for taking part. Where do you usually get your daily news about local or world events?",
        "Can you describe a situation where you realized a headline or social media post was misleading?",
        "Some people feel short video clips make complex topics easier to follow, while others say they oversimplify important issues. What do you think?",
        "Should secondary schools teach a dedicated course on verifying online information and media literacy? Why?"
      ],
      bicara: 45
    },
    {
      id: "s-017",
      tipe: "interview",
      judul: "Environmental Habits & Sustainability",
      penulis: "TOEFL Bareng",
      aksen: "Australian (en-AU)",
      audio: ["audio/s-017-0.mp3", "audio/s-017-1.mp3", "audio/s-017-2.mp3", "audio/s-017-3.mp3"],
      situasi: "A sustainability committee member is interviewing students about practical ways communities can reduce waste.",
      pertanyaan: [
        "Thank you for your time. What is one small habit you practice to reduce waste in your daily routine?",
        "Can you share an example of a campus or city policy that successfully changed people's environmental behavior?",
        "Who bears greater responsibility for reducing carbon emissions: individual consumers or large corporations and governments? Explain your stance.",
        "If your university received a large grant for sustainability, what single project should it fund first and why?"
      ],
      bicara: 45
    },

    {
      id: "s-018",
      tipe: "listen-repeat",
      judul: "University Health Clinic Desk",
      penulis: "TOEFL Bareng",
      aksen: "Australian (en-AU)",
      audio: ["audio/s-018-0.mp3", "audio/s-018-1.mp3", "audio/s-018-2.mp3", "audio/s-018-3.mp3", "audio/s-018-4.mp3", "audio/s-018-5.mp3", "audio/s-018-6.mp3"],
      situasi: "You are training to greet patients at the student health clinic. Listen to the head nurse and repeat each sentence accurately.",
      kalimat: [
        "Please fill out this intake form.",
        "Have your student card ready at check-in.",
        "Same-day appointments open every morning at eight.",
        "The pharmacy window is just down the corridor.",
        "Remember to bring your immunization record before the fall semester starts.",
        "If you develop a fever over the weekend, call the after-hours nurse line directly.",
        "Students who need to cancel an appointment should notify the clinic at least four hours in advance."
      ]
    },
    {
      id: "s-019",
      tipe: "listen-repeat",
      judul: "Art Gallery Docent Training",
      penulis: "TOEFL Bareng",
      aksen: "British (en-GB)",
      audio: ["audio/s-019-0.mp3", "audio/s-019-1.mp3", "audio/s-019-2.mp3", "audio/s-019-3.mp3", "audio/s-019-4.mp3", "audio/s-019-5.mp3", "audio/s-019-6.mp3"],
      situasi: "You are preparing to guide weekend tours at a contemporary art gallery. Listen to the curator and repeat each sentence clearly.",
      kalimat: [
        "Please stay behind the floor line.",
        "Backpacks must be checked near the lobby.",
        "Sculptures should never be touched by visitors.",
        "Audio guides are available at no extra charge.",
        "The temporary photography exhibit remains open until the end of October.",
        "Sketching with dry pencils is welcome, though ink pens and markers are prohibited.",
        "Before entering the main atrium, kindly silence your mobile phones so other guests can enjoy the space."
      ]
    },
    {
      id: "s-020",
      tipe: "listen-repeat",
      judul: "Community Food Co-op Orientation",
      penulis: "TOEFL Bareng",
      aksen: "New Zealand (en-NZ)",
      audio: ["audio/s-020-0.mp3", "audio/s-020-1.mp3", "audio/s-020-2.mp3", "audio/s-020-3.mp3", "audio/s-020-4.mp3", "audio/s-020-5.mp3", "audio/s-020-6.mp3"],
      situasi: "You are volunteering at a neighborhood food cooperative. Listen to the floor supervisor and repeat each sentence carefully.",
      kalimat: [
        "Fresh produce arrives every Tuesday morning.",
        "Sort bruised fruit into the compost bin.",
        "Reusable jars can be weighed before filling.",
        "Organic grain bins are labeled by harvest date.",
        "Always check the expiration sticker before placing dairy items on the front shelf.",
        "Members who volunteer three hours each month receive a discount on grocery purchases.",
        "If you notice a spill near the refrigerated display, place a yellow warning sign there right away."
      ]
    },
    {
      id: "s-021",
      tipe: "listen-repeat",
      judul: "Marine Aquarium Visitor Guide",
      penulis: "TOEFL Bareng",
      aksen: "Canadian (en-CA)",
      audio: ["audio/s-021-0.mp3", "audio/s-021-1.mp3", "audio/s-021-2.mp3", "audio/s-021-3.mp3", "audio/s-021-4.mp3", "audio/s-021-5.mp3", "audio/s-021-6.mp3"],
      situasi: "You are joining the visitor education team at a coastal marine aquarium. Listen to the senior guide and repeat each sentence exactly.",
      kalimat: [
        "The tidal pool closes at five o'clock.",
        "Wash your hands before touching any starfish.",
        "Flash photography can startle the sea turtles.",
        "Penguin feeding talks take place twice each day.",
        "Keep both feet on the walkway while crossing the glass observation tunnel.",
        "Our conservation team rescues injured seabirds brought in from beaches along the northern coast.",
        "Please encourage school groups to speak softly when entering the dimly lit deep-sea jellyfish gallery."
      ]
    },
    {
      id: "s-022",
      tipe: "listen-repeat",
      judul: "Campus Bookstore & Textbook Buyback",
      penulis: "TOEFL Bareng",
      aksen: "North American (en-US)",
      audio: ["audio/s-022-0.mp3", "audio/s-022-1.mp3", "audio/s-022-2.mp3", "audio/s-022-3.mp3", "audio/s-022-4.mp3", "audio/s-022-5.mp3", "audio/s-022-6.mp3"],
      situasi: "You are working at the university bookstore during finals week. Listen to your manager and repeat each sentence accurately.",
      kalimat: [
        "Bring your textbook and receipt together.",
        "Rental books are due Friday afternoon.",
        "Highlighting is fine, but water damage isn't.",
        "Buyback prices depend on next semester's course list.",
        "Students ordering lab manuals online can pick them up at the express counter.",
        "Please inspect the binding carefully before accepting any used hardcover textbook for resale.",
        "If a required edition is temporarily out of stock, offer to reserve a copy and notify the student by email."
      ]
    },
    {
      id: "s-023",
      tipe: "interview",
      judul: "Preventive Health & Everyday Habits",
      penulis: "TOEFL Bareng",
      aksen: "Canadian (en-CA)",
      audio: ["audio/s-023-0.mp3", "audio/s-023-1.mp3", "audio/s-023-2.mp3", "audio/s-023-3.mp3"],
      situasi: "A public health researcher is interviewing students about daily habits that influence long-term well-being.",
      pertanyaan: [
        "Thanks for joining us. What daily routine helps you stay physically and mentally healthy?",
        "Can you describe a time when changing a small habit made a noticeable difference in your energy or mood?",
        "Do you think employers and schools should invest more in preventive wellness programs than in treating stress later? Why?",
        "Some people argue that busy lifestyles make healthy cooking unrealistic. How do you think communities could make nutritious food easier to access?"
      ],
      bicara: 45
    },
    {
      id: "s-024",
      tipe: "interview",
      judul: "Tourism & Cultural Heritage",
      penulis: "TOEFL Bareng",
      aksen: "British (en-GB)",
      audio: ["audio/s-024-0.mp3", "audio/s-024-1.mp3", "audio/s-024-2.mp3", "audio/s-024-3.mp3"],
      situasi: "You are participating in a study on how tourism affects historic cities and local communities.",
      pertanyaan: [
        "Welcome! What kind of destination do you prefer when traveling for a holiday?",
        "Can you tell me about a historic place or museum visit that left a strong impression on you?",
        "Many popular cities struggle with overcrowding from tourists. Should governments limit daily visitor numbers at famous landmarks? Why or why not?",
        "How can local businesses benefit from international tourism without losing the authentic character of their neighborhood?"
      ],
      bicara: 45
    },
    {
      id: "s-025",
      tipe: "interview",
      judul: "Lifelong Learning & Career Shifts",
      penulis: "TOEFL Bareng",
      aksen: "New Zealand (en-NZ)",
      audio: ["audio/s-025-0.mp3", "audio/s-025-1.mp3", "audio/s-025-2.mp3", "audio/s-025-3.mp3"],
      situasi: "A career-development researcher is asking young adults how they plan to keep learning beyond university.",
      pertanyaan: [
        "Thanks for your time. What new skill outside your main field would you most like to learn?",
        "Can you describe a challenge you overcame by teaching yourself something unfamiliar?",
        "In rapidly changing job markets, do you think broad general skills or narrow technical expertise matter more? Explain your view.",
        "Should companies give employees paid study hours each month to upgrade their skills? Why or why not?"
      ],
      bicara: 45
    },
    {
      id: "s-026",
      tipe: "interview",
      judul: "Financial Literacy for Young Adults",
      penulis: "TOEFL Bareng",
      aksen: "North American (en-US)",
      audio: ["audio/s-026-0.mp3", "audio/s-026-1.mp3", "audio/s-026-2.mp3", "audio/s-026-3.mp3"],
      situasi: "An economics researcher is interviewing students about managing budgets and saving money early in life.",
      pertanyaan: [
        "Thanks for speaking with me. How do you usually keep track of your weekly or monthly expenses?",
        "Can you share a lesson you learned from an unplanned purchase or budgeting mistake?",
        "Do you think high schools should make personal finance a mandatory graduation requirement? Why or why not?",
        "Some people prefer saving cautiously for the future, while others value spending on experiences while they are young. Where do you stand?"
      ],
      bicara: 45
    },
    {
      id: "s-027",
      tipe: "interview",
      judul: "Prioritizing Scientific Research Funding",
      penulis: "TOEFL Bareng",
      aksen: "British (en-GB)",
      audio: ["audio/s-027-0.mp3", "audio/s-027-1.mp3", "audio/s-027-2.mp3", "audio/s-027-3.mp3"],
      situasi: "A science policy researcher is gathering public perspectives on how governments allocate limited research budgets.",
      pertanyaan: [
        "Thank you for taking part. Which area of science or technology excites you the most today?",
        "Can you recall a scientific discovery that noticeably improved everyday life in your community?",
        "Should governments focus more funding on practical problems like healthcare and clean energy, or on basic curiosity-driven research like space exploration?",
        "How can scientists communicate their findings more clearly so that the general public trusts and understands research?"
      ],
      bicara: 45
    },
    {
      "id": "s-028",
      "tipe": "listen-repeat",
      "judul": "Hotel Front Desk Training",
      "penulis": "Claude (AI)",
      "situasi": "You are starting a part-time job at a hotel front desk. Listen to your manager and repeat each sentence exactly.",
      "kalimat": [
        "Greet every guest warmly.",
        "Ask for a photo ID at check-in.",
        "Breakfast is served downstairs until ten o'clock.",
        "Room keys stop working at noon on the departure day.",
        "If a guest has heavy luggage, please offer to call a porter.",
        "Before you assign a room, check that housekeeping has marked it as clean.",
        "When two guests arrive at once, acknowledge the second one so that nobody feels ignored."
      ]
    },
    {
      "id": "s-029",
      "tipe": "interview",
      "judul": "Cooking and Eating at Home",
      "penulis": "Claude (AI)",
      "situasi": "You have agreed to take part in a study about everyday food habits. A researcher will ask you a few questions.",
      "pertanyaan": [
        "Thanks for joining. How often do you prepare your own meals?",
        "Can you describe a dish that you enjoy making or eating at home, and tell me why you like it?",
        "Some people believe that everyone should learn to cook before living on their own. Do you agree? Why or why not?",
        "Do you think food delivery services have had a mostly positive or mostly negative effect on how people eat? Why?"
      ],
      "bicara": 45
    },
    {
      "id": "s-030",
      "tipe": "listen-repeat",
      "judul": "Dining Hall Kitchen Shift",
      "penulis": "Claude (AI)",
      "situasi": "You are a new student worker in a university dining hall. Listen to the kitchen supervisor and repeat each sentence exactly.",
      "kalimat": [
        "Tie back long hair.",
        "Wash your hands before every shift.",
        "Cutting boards are sorted by color here.",
        "Keep raw meat on the lowest shelf of the refrigerator.",
        "Each tray of hot food needs a label showing the time.",
        "If the floor gets wet, put out a warning sign before you start mopping.",
        "Tell a supervisor right away whenever a student asks about an ingredient that you are unsure of."
      ]
    },
    {
      "id": "s-031",
      "tipe": "interview",
      "judul": "Music in Daily Life",
      "penulis": "Claude (AI)",
      "situasi": "You are being interviewed for a project about the role of music in people's lives. The interviewer will ask you a few questions.",
      "pertanyaan": [
        "Thank you for coming. When during the day do you usually listen to music?",
        "Can you tell me about a song or a performance that you remember well? What made it memorable?",
        "Some people say that listening to music helps them concentrate, while others find it distracting. What is your view?",
        "Do you think schools should require all children to learn a musical instrument? Why or why not?"
      ],
      "bicara": 45
    },
    {
      "id": "s-032",
      "tipe": "listen-repeat",
      "judul": "Community Pool Rules",
      "penulis": "Claude (AI)",
      "situasi": "You are training to be an assistant at a community swimming pool. Listen to the head lifeguard and repeat each sentence exactly.",
      "kalimat": [
        "Walk, don't run, please.",
        "Everyone should shower before swimming.",
        "The deep end is past the blue rope.",
        "Children under eight must stay with an adult.",
        "Glass bottles are not allowed anywhere near the water.",
        "If you hear three short whistles, help people leave the pool calmly.",
        "Swimming lessons use the two outer lanes, so please direct lap swimmers to the middle ones."
      ]
    },
    {
      "id": "s-033",
      "tipe": "interview",
      "judul": "Shopping and Consumer Choices",
      "penulis": "Claude (AI)",
      "situasi": "You have volunteered for a survey about shopping habits. A researcher will ask you some questions.",
      "pertanyaan": [
        "Thanks for your time. Do you usually shop online or in stores?",
        "Can you describe something you bought recently and how you decided to buy it?",
        "Some people think online reviews are the most reliable guide when choosing a product. Do you agree? Why or why not?",
        "Should companies be required to make products that can be repaired rather than replaced? Why?"
      ],
      "bicara": 45
    },
    {
      "id": "s-034",
      "tipe": "listen-repeat",
      "judul": "Animal Shelter Volunteer Briefing",
      "penulis": "Claude (AI)",
      "situasi": "You are volunteering at an animal shelter for the first time. Listen to the coordinator and repeat each sentence exactly.",
      "kalimat": [
        "Please sign in first.",
        "Wear closed shoes around the dogs.",
        "The cats rest in the back room.",
        "Never open two kennel doors at the same time.",
        "Fresh water bowls should be filled every morning and afternoon.",
        "If an animal seems nervous, give it some space and speak in a quiet voice.",
        "Visitors who want to adopt a pet need to complete an interview before taking one home."
      ]
    },
    {
      "id": "s-035",
      "tipe": "interview",
      "judul": "Celebrations and Traditions",
      "penulis": "Claude (AI)",
      "situasi": "You are taking part in a study about how people celebrate special occasions. An interviewer will ask you a few questions.",
      "pertanyaan": [
        "Thanks for being here. Which holiday or occasion do you most look forward to?",
        "Can you describe how you celebrated it the last time?",
        "Some people feel that traditions lose their meaning when they change over time. Do you agree? Why or why not?",
        "Do you think businesses have too much influence on the way holidays are celebrated today? Explain your view."
      ],
      "bicara": 45
    },
    {
      "id": "s-036",
      "tipe": "listen-repeat",
      "judul": "Theater Usher Training",
      "penulis": "Claude (AI)",
      "situasi": "You are learning to work as an usher at a theater. Listen to the house manager and repeat each sentence exactly.",
      "kalimat": [
        "Check every ticket carefully.",
        "Row letters are printed on the floor.",
        "The doors open thirty minutes before the show.",
        "Please remind the audience to silence their phones.",
        "Latecomers must wait in the lobby until the first scene ends.",
        "If someone is sitting in the wrong seat, politely ask to see their ticket.",
        "During an emergency, stay beside your assigned exit and guide people outside without rushing them."
      ]
    },
    {
      "id": "s-037",
      "tipe": "interview",
      "judul": "Reading for Pleasure",
      "penulis": "Claude (AI)",
      "situasi": "You have agreed to be interviewed for a study about reading habits. The researcher will ask you a few questions.",
      "pertanyaan": [
        "Thank you for joining. What kinds of things do you like to read in your free time?",
        "Can you tell me about something you read recently that stayed in your mind?",
        "Some people prefer printed books to reading on a screen. Which do you think is better, and why?",
        "Do you think watching a film adaptation can be as valuable as reading the original book? Why or why not?"
      ],
      "bicara": 45
    },
    {
      "id": "s-038",
      "tipe": "listen-repeat",
      "judul": "Bike Rental Counter",
      "penulis": "Claude (AI)",
      "situasi": "You are a new employee at a bicycle rental shop. Listen to the owner and repeat each sentence exactly.",
      "kalimat": [
        "Test both brakes first.",
        "Every rental includes a free helmet.",
        "Adjust the seat to match the rider's height.",
        "The hourly rate is cheaper after the first two hours.",
        "Customers need to leave a deposit before taking a bicycle out.",
        "Make a note of any scratches while the customer is still standing beside you.",
        "If a bicycle is returned after closing time, the renter will be charged for one additional day."
      ]
    },
    {
      "id": "s-039",
      "tipe": "interview",
      "judul": "Friendship and Social Ties",
      "penulis": "Claude (AI)",
      "situasi": "You are participating in a research project about friendship. A researcher will ask you a few questions.",
      "pertanyaan": [
        "Thanks for taking part. How do you usually spend time with your friends?",
        "Can you describe how you met one of your close friends?",
        "Some people say it becomes harder to make new friends as we get older. Do you agree? Why or why not?",
        "Do you think friendships that exist mainly online can be as strong as those formed in person? Why?"
      ],
      "bicara": 45
    },
    {
      "id": "s-040",
      "tipe": "listen-repeat",
      "judul": "Campus Print Shop",
      "penulis": "Claude (AI)",
      "situasi": "You are starting work at a campus print shop. Listen to your coworker and repeat each sentence exactly.",
      "kalimat": [
        "Count the pages first.",
        "Color printing costs a little more.",
        "Posters are usually ready by the next afternoon.",
        "Ask whether the customer wants one side or two.",
        "Large files should be saved in the folder marked with today's date.",
        "When the paper jams, open the side panel and remove the sheet very slowly.",
        "Before printing fifty copies of anything, always show the customer a single sample page for approval."
      ]
    },
    {
      "id": "s-041",
      "tipe": "interview",
      "judul": "Pets and Animal Companions",
      "penulis": "Claude (AI)",
      "situasi": "You have agreed to answer questions for a study about people and animals. An interviewer will speak with you.",
      "pertanyaan": [
        "Thanks for joining. Have you ever had a pet or spent time caring for an animal?",
        "Can you describe an experience with an animal that you remember clearly?",
        "Some people argue that large dogs should not be kept in small city apartments. What do you think, and why?",
        "Should people be required to take a short course before they are allowed to own a pet? Why or why not?"
      ],
      "bicara": 45
    },
    {
      "id": "s-042",
      "tipe": "listen-repeat",
      "judul": "Planetarium Visit",
      "penulis": "Claude (AI)",
      "situasi": "You are being trained to welcome visitors at a planetarium. Listen to the guide and repeat each sentence exactly.",
      "kalimat": [
        "Please take your seats.",
        "The show lasts about forty minutes.",
        "Lean back and look up at the dome.",
        "Food and drinks should stay outside the theater.",
        "The lights will fade slowly so your eyes can adjust.",
        "Anyone who feels dizzy during the program may close their eyes or step out.",
        "After the presentation, you are welcome to view the meteorite collection displayed near the main entrance."
      ]
    },
    {
      "id": "s-043",
      "tipe": "interview",
      "judul": "Sports Fans and Team Play",
      "penulis": "Claude (AI)",
      "situasi": "You are being interviewed for a project about sports and community. The interviewer will ask you a few questions.",
      "pertanyaan": [
        "Thank you for coming. Do you prefer playing sports or watching them?",
        "Can you tell me about a game or match that you played in or watched recently?",
        "Some people believe team sports teach skills that individual sports cannot. Do you agree? Why or why not?",
        "Do you think cities should spend public money on large sports stadiums? Explain your opinion."
      ],
      "bicara": 45
    },
    {
      "id": "s-044",
      "tipe": "listen-repeat",
      "judul": "Residence Hall Move-In Day",
      "penulis": "Claude (AI)",
      "situasi": "You are helping with move-in day at a student residence hall. Listen to the resident advisor and repeat each sentence exactly.",
      "kalimat": [
        "Welcome to your new home.",
        "Pick up your keys at this table.",
        "The elevators are reserved for heavy boxes today.",
        "Parking outside the entrance is limited to twenty minutes.",
        "Each room comes with a bed, a desk, and a closet.",
        "If something in your room is damaged, report it online before the weekend.",
        "Residents are invited to a short meeting in the common room this evening to discuss shared responsibilities."
      ]
    },
    {
      "id": "s-045",
      "tipe": "interview",
      "judul": "Clothing and Personal Style",
      "penulis": "Claude (AI)",
      "situasi": "You have volunteered for a study about how people choose what to wear. A researcher will ask you some questions.",
      "pertanyaan": [
        "Thanks for your help. What do you usually wear on an ordinary weekday?",
        "Can you describe an occasion when you thought carefully about what to wear?",
        "Some people say that school uniforms benefit students. Do you agree? Why or why not?",
        "Do you think it is fair for people to be judged at work by the way they dress? Why?"
      ],
      "bicara": 45
    },
    {
      "id": "s-046",
      "tipe": "listen-repeat",
      "judul": "Farmers' Market Stall",
      "penulis": "Claude (AI)",
      "situasi": "You are helping to sell produce at a weekend farmers' market. Listen to the farmer and repeat each sentence exactly.",
      "kalimat": [
        "These apples are very fresh.",
        "Put the price signs in front.",
        "We picked the strawberries early this morning.",
        "Keep the leafy greens in the shade under the table.",
        "Customers can pay with cash or by scanning this code.",
        "If someone asks how to cook the squash, hand them one of our recipe cards.",
        "Toward closing time, we lower the price of soft fruit so that less of it goes to waste."
      ]
    },
    {
      "id": "s-047",
      "tipe": "interview",
      "judul": "Photos and Personal Memories",
      "penulis": "Claude (AI)",
      "situasi": "You are taking part in a study about how people record their experiences. An interviewer will ask you a few questions.",
      "pertanyaan": [
        "Thank you for joining. How often do you take photographs?",
        "Can you describe a photo that is special to you and explain what it shows?",
        "Some people think that taking many pictures keeps us from enjoying the moment. What is your opinion?",
        "Do you think people should need permission before posting pictures of others online? Why or why not?"
      ],
      "bicara": 45
    },
    {
      "id": "s-048",
      "tipe": "listen-repeat",
      "judul": "Pottery Studio Introduction",
      "penulis": "Claude (AI)",
      "situasi": "You are joining the staff of a community pottery studio. Listen to the instructor and repeat each sentence exactly.",
      "kalimat": [
        "Put on an apron.",
        "The wet clay is stored over here.",
        "Please wipe the wheel after you use it.",
        "Carve your initials into the bottom of each piece.",
        "Unfinished work should be covered with plastic so it stays soft.",
        "Never pour leftover clay into the sink, because it can easily block the pipes.",
        "Pieces usually need to dry for about a week before they can safely go into the kiln."
      ]
    },
    {
      "id": "s-049",
      "tipe": "interview",
      "judul": "Weather and the Seasons",
      "penulis": "Claude (AI)",
      "situasi": "You have agreed to participate in a survey about how weather affects daily life. A researcher will ask you a few questions.",
      "pertanyaan": [
        "Thanks for being here. What is the weather usually like where you live?",
        "Can you tell me about a time when the weather changed your plans?",
        "Some people claim that the weather strongly affects their mood and productivity. Is that true for you? Why or why not?",
        "Would you rather live in a place with four distinct seasons or one that is mild all year? Why?"
      ],
      "bicara": 45
    },
    {
      "id": "s-050",
      "tipe": "listen-repeat",
      "judul": "Campus Mail Room",
      "penulis": "Claude (AI)",
      "situasi": "You are a new assistant in a university mail room. Listen to your supervisor and repeat each sentence exactly.",
      "kalimat": [
        "Scan each package first.",
        "Letters go into the numbered boxes.",
        "Students receive a message when a parcel arrives.",
        "Ask for a student card before releasing any item.",
        "Packages that contain food should be placed on the front shelf.",
        "If the name on a label is unclear, set the item aside and check the directory.",
        "Any parcel that has not been collected within two weeks is normally returned to the original sender."
      ]
    },

    // TAMBAHKAN SOAL BARU DI SINI (SPEAKING)
  ]
};
