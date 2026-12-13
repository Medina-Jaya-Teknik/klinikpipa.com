export interface AreaInfo {
  slug: string;
  name: string;
  displayName: string;
  region: string;
  arrivalTime: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
  localNotes: string;
  landmark: string;
  subAreas: string[];
}

export interface ServiceInfo {
  id: string;
  name: string;
  heading: string;
  subheading: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  price: string;
  features: string[];
}

export const siteConfig = {
  name: "Klinik Pipa",
  legalName: "Klinik Pipa Bandung",
  tagline: "Jasa saluran mampet Bandung, deteksi pipa bocor, dan cuci detox pipa",
  description:
    "Jasa saluran mampet Bandung, deteksi pipa bocor, dan cuci detox pipa 24 jam tanpa bongkar keramik. Tarif mulai Rp150rb, bergaransi. WA 0898-9890-071.",
  domain: "https://klinikpipa.com",
  phone: "+62 898-9890-071",
  phoneRaw: "+628989890071",
  whatsappNumber: "628989890071",
  address: {
    street: "Jl. Cibarengkok RT/RW 09/04, Kel. Sukabungah, Kec. Sukajadi",
    city: "Kota Bandung",
    province: "Jawa Barat",
    postalCode: "40162",
    country: "ID",
    geo: {
      latitude: -6.8928,
      longitude: 107.5959,
    },
  },
  openingHours: "Mo-Su 00:00-23:59",
  priceRange: "Rp150.000 - Rp850.000+",
  rating: {
    ratingValue: "4.9",
    reviewCount: "412",
    bestRating: "5",
  },
  areas: [
    {
      slug: "bandung",
      name: "Kota Bandung",
      displayName: "Kota Bandung",
      region: "Jawa Barat",
      arrivalTime: "20-40 menit",
      metaTitle: "Cakupan Layanan Pipa Kota Bandung 24 Jam | Klinik Pipa",
      metaDescription:
        "Daftar kecamatan layanan saluran mampet, deteksi pipa bocor, dan cuci detox pipa di Kota Bandung 24 jam tanpa bongkar. Mulai Rp150rb. WA 0898-9890-071.",
      description:
        "Pusat pos layanan saluran mampet, deteksi pipa bocor tersembunyi, dan cuci detox pipa air bersih 24 jam untuk seluruh kecamatan di Kota Bandung.",
      localNotes:
        "Dari rumah tinggal di kawasan pusat kota hingga ruko, kafe, dan perkantoran, instalasi pipa lama maupun baru di Kota Bandung sering mengalami sumbatan lemak dapur, endapan kerak PDAM, serta kebocoran halus di balik keramik. Armada teknisi kami berangkat dari pos Sukajadi sehingga menjangkau Bandung Utara, Tengah, Timur, Barat, dan Selatan dengan cepat.",
      landmark: "Alun-Alun Bandung, Gedung Sate, Jalan Braga, Pasupati",
      subAreas: ["Bandung Wetan", "Sumur Bandung", "Lengkong", "Regol", "Cibeunying", "Sukajadi", "Cicendo", "Antapani"],
    },
    {
      slug: "sukajadi",
      name: "Sukajadi",
      displayName: "Sukajadi",
      region: "Kota Bandung",
      arrivalTime: "15-30 menit",
      metaTitle: "Jasa Saluran Mampet Sukajadi Bandung | Klinik Pipa",
      metaDescription:
        "Jasa saluran mampet Sukajadi, PVJ, dan Pasteur tanpa bongkar keramik. Tangani WC, wastafel, dan pipa bocor 24 jam mulai Rp150rb. WA 0898-9890-071.",
      description:
        "Jasa saluran mampet, deteksi titik pipa bocor, dan pencucian kerak pipa air untuk hunian, kafe, dan usaha di sekitar Sukajadi dan PVJ.",
      localNotes:
        "Karena pos utama Klinik Pipa berada di Kelurahan Sukabungah, Kecamatan Sukajadi, panggilan darurat di sekitar Jalan Sukajadi, Cipedes, dan Pasteur bisa langsung ditangani dalam hitungan belasan menit. Kasus yang paling sering kami selesaikan di area ini meliputi lemak dapur restoran, kloset kosan tersumbat, dan pipa PDAM bocor di bawah lantai garasi.",
      landmark: "Paris Van Java (PVJ), Jalan Sukajadi, Pasteur, Gunung Batu",
      subAreas: ["Sukabungah", "Cipedes", "Pasteur", "Sukagalih", "Sukawarna", "Sekitar PVJ"],
    },
    {
      slug: "cicendo",
      name: "Cicendo",
      displayName: "Cicendo",
      region: "Kota Bandung",
      arrivalTime: "20-35 menit",
      metaTitle: "Jasa Saluran Mampet Cicendo Bandung | Klinik Pipa",
      metaDescription:
        "Jasa saluran mampet Cicendo, Pasirkaliki, dan Rajawali tanpa bongkar keramik. Tangani WC, wastafel, dan pipa bocor 24 jam mulai Rp150rb. WA 0898-9890-071.",
      description:
        "Pos siaga teknisi pelancar saluran mampet, deteksi pipa bocor akustik, dan cuci detox pipa kotor tanpa bobok untuk area Cicendo dan Pasirkaliki.",
      localNotes:
        "Kawasan Cicendo didominasi rumah lawas, hotel, ruko kuliner, dan perkantoran sekitar Pasirkaliki dan Stasiun Bandung. Banyak instalasi pipa di sini memiliki jalur belokan sempit yang rawan mampet jika dipaksa soda api. Kami memakai kabel spiral fleksibel dan kamera endoskop agar saluran lancar tanpa merusak lantai bangunan.",
      landmark: "Stasiun Bandung, Istana Plaza, Pasirkaliki, Jalan Rajawali",
      subAreas: ["Arjuna", "Husen Sastranegara", "Pajajaran", "Pamoyanan", "Pasirkaliki", "Sukaraja"],
    },
    {
      slug: "buah-batu",
      name: "Buah Batu",
      displayName: "Buah Batu",
      region: "Kota Bandung",
      arrivalTime: "25-40 menit",
      metaTitle: "Jasa Saluran Mampet Buah Batu Bandung | Klinik Pipa",
      metaDescription:
        "Jasa saluran mampet Buah Batu & Margacinta tanpa bongkar keramik. Tangani WC, wastafel dapur, got, dan pipa bocor 24 jam mulai Rp150rb. WA 0898-9890-071.",
      description:
        "Jasa saluran mampet WC dan wastafel, deteksi pipa bocor PDAM, serta cuci detox pipa kotor untuk perumahan dan ruko di Buah Batu.",
      localNotes:
        "Area Buah Batu, Margacinta, hingga Terusan Buah Batu memiliki banyak kompleks perumahan padat dan deretan usaha kuliner. Endapan minyak goreng di pipa wastafel serta saluran got halaman yang penuh pasir saat musim hujan menjadi keluhan rutin yang kami tuntaskan menggunakan mesin spiral torsi tinggi.",
      landmark: "Jalan Buah Batu, Margacinta, Terusan Buah Batu, Sekejati",
      subAreas: ["Cijawura", "Jatisari", "Margasari", "Sekejati", "Margacinta", "Terusan Buah Batu"],
    },
    {
      slug: "antapani",
      name: "Antapani",
      displayName: "Antapani",
      region: "Kota Bandung",
      arrivalTime: "25-40 menit",
      metaTitle: "Jasa Saluran Mampet Antapani Bandung | Klinik Pipa",
      metaDescription:
        "Jasa saluran mampet Antapani & Terusan Jakarta tanpa bongkar keramik. Pelancaran WC, wastafel, got, dan pipa bocor 24 jam mulai Rp150rb. WA 0898-9890-071.",
      description:
        "Pelancaran saluran mampet, deteksi pipa bocor halus di dinding, dan cuci kerak pipa air tanpa merusak keramik lantai di kawasan Antapani.",
      localNotes:
        "Perumahan di Antapani banyak menggunakan instalasi pipa tanam di bawah lantai keramik dan tembok bersama. Saat muncul rembesan dinding atau tagihan air melonjak, sensor akustik geofon kami melacak titik bocor secara presisi sehingga perbaikan tidak perlu membongkar seluruh ruangan.",
      landmark: "Terusan Jakarta, Gasibu Mini Antapani, Terminal Antapani",
      subAreas: ["Antapani Kidul", "Antapani Kulon", "Antapani Tengah", "Antapani Wetan", "Terusan Jakarta", "Cicadas"],
    },
    {
      slug: "arcamanik",
      name: "Arcamanik",
      displayName: "Arcamanik",
      region: "Kota Bandung",
      arrivalTime: "25-45 menit",
      metaTitle: "Jasa Saluran Mampet Arcamanik Bandung | Klinik Pipa",
      metaDescription:
        "Jasa saluran mampet Arcamanik & Sukamiskin tanpa bongkar keramik. Tangani WC, wastafel, got, dan pipa bocor 24 jam mulai Rp150rb. WA 0898-9890-071.",
      description:
        "Jasa saluran mampet, pelacakan titik pipa bocor, dan cuci detox instalasi pipa air bersih untuk rumah tinggal di Arcamanik dan Sukamiskin.",
      localNotes:
        "Banyak rumah di Arcamanik dan Cisaranten menggunakan air tanah (jet pump/submersible) yang cenderung meninggalkan kerak kuning dan lumpur halus di dalam jalur pipa keran. Selain pelancaran saluran buangan mampet, layanan hydro detox pipa kami sering dipanggil untuk mengembalikan kejernihan dan debit air rumah.",
      landmark: "SOR Arcamanik, Jalan Pacuan Kuda, Sukamiskin, Cisaranten",
      subAreas: ["Cisaranten Bina Harapan", "Cisaranten Endah", "Cisaranten Kulon", "Sukamiskin", "Arcamanik Endah"],
    },
    {
      slug: "dago",
      name: "Dago / Coblong",
      displayName: "Dago & Coblong",
      region: "Kota Bandung",
      arrivalTime: "20-35 menit",
      metaTitle: "Jasa Saluran Mampet Dago & Coblong | Klinik Pipa",
      metaDescription:
        "Jasa saluran mampet Dago, Coblong, dan Dipatiukur tanpa bongkar keramik. Siap layani kosan, resto, dan rumah 24 jam mulai Rp150rb. WA 0898-9890-071.",
      description:
        "Jasa saluran mampet, deteksi kebocoran pipa, dan detox instalasi air untuk kosan, kafe, vila, serta hunian di Dago, Coblong, dan Dipatiukur.",
      localNotes:
        "Tingginya aktivitas indekos mahasiswa, kafe, dan restoran di sekitar ITB, Dipatiukur, dan Dago Atas membuat saluran floor drain kamar mandi dan grease trap dapur cepat tersumbat rambut serta lemak. Tim kami siap dipanggil malam hari maupun dini hari agar operasional usaha dan penghuni kos tidak terganggu.",
      landmark: "ITB, Simpang Dago, Dipatiukur, Dago Pakar",
      subAreas: ["Cipaganti", "Dago", "Lebak Gede", "Lebak Siliwangi", "Sadang Serang", "Sekeloa", "Dago Pakar"],
    },
    {
      slug: "cileunyi",
      name: "Cileunyi",
      displayName: "Cileunyi & Jatinangor",
      region: "Kabupaten Bandung",
      arrivalTime: "35-55 menit",
      metaTitle: "Jasa Saluran Mampet Cileunyi & Jatinangor | Klinik Pipa",
      metaDescription:
        "Jasa saluran mampet Cileunyi & Jatinangor tanpa bongkar keramik. Tangani WC, wastafel kosan, got, dan pipa bocor 24 jam mulai Rp150rb. WA 0898-9890-071.",
      description:
        "Layanan pelancar saluran mampet, deteksi kebocoran pipa tersembunyi, dan cuci detox pipa kotor untuk rumah dan kosan di Cileunyi serta Jatinangor.",
      localNotes:
        "Wilayah Cileunyi, Cinunuk, hingga kawasan kampus Jatinangor dipenuhi rumah klaster dan bangunan indekos bertingkat. Kami menangani sumbatan pipa vertikal antar lantai, kloset mampet benda asing, hingga pelacakan pipa pompa air yang bocor di bawah halaman rumah.",
      landmark: "Gerbang Tol Cileunyi, Cinunuk, Kawasan Kampus Jatinangor",
      subAreas: ["Cileunyi Kulon", "Cileunyi Wetan", "Cinunuk", "Cibiru Hilir", "Cimekar", "Jatinangor"],
    },
    {
      slug: "ujungberung",
      name: "Ujungberung",
      displayName: "Ujungberung",
      region: "Kota Bandung",
      arrivalTime: "30-45 menit",
      metaTitle: "Jasa Saluran Mampet Ujungberung Bandung | Klinik Pipa",
      metaDescription:
        "Jasa saluran mampet Ujungberung & AH Nasution tanpa bongkar keramik. Pelancaran WC, wastafel, dan deteksi pipa bocor 24 jam mulai Rp150rb. WA 0898-9890-071.",
      description:
        "Jasa saluran mampet tanpa bongkar keramik, pelacakan pipa bocor, dan cuci detox pipa air keran keruh di kawasan Ujungberung dan AH Nasution.",
      localNotes:
        "Rumah dan pertokoan di sepanjang Jalan AH Nasution hingga kaki perbukitan Ujungberung kerap menghadapi saluran got penuh endapan pasir serta pipa air bersih yang berkerak lumpur. Mesin spiral dan hydro pressure flushing kami membersihkan pipa hingga tuntas tanpa merusak struktur rumah.",
      landmark: "Alun-Alun Ujungberung, Jalan AH Nasution, Ubertos",
      subAreas: ["Cigending", "Pasanggrahan", "Pasirendah", "Pasirjati", "Pasirwangi", "Sindangjaya"],
    },
    {
      slug: "cimahi",
      name: "Cimahi",
      displayName: "Kota Cimahi",
      region: "Kota Cimahi",
      arrivalTime: "25-40 menit",
      metaTitle: "Jasa Saluran Mampet Cimahi 24 Jam | Klinik Pipa",
      metaDescription:
        "Jasa saluran mampet Kota Cimahi tanpa bongkar keramik. Melayani Cimahi Utara, Tengah, dan Selatan untuk WC, wastafel, serta pipa bocor. WA 0898-9890-071.",
      description:
        "Jasa saluran mampet bergaransi, deteksi pipa bocor sensor akustik, dan cuci detox pipa air bersih untuk rumah serta ruko di seluruh Kota Cimahi.",
      localNotes:
        "Berbatasan langsung dengan pos utama kami di Bandung Barat Daya/Sukajadi, akses teknisi ke Cimahi Utara, Cimahi Tengah, dan Cimahi Selatan sangat cepat. Kami rutin menangani wastafel penuh lemak, kloset mampet, serta kebocoran pipa air PDAM di perumahan Cihanjuang, Baros, hingga Leuwigajah.",
      landmark: "Alun-Alun Cimahi, Baros, Leuwigajah, Cihanjuang",
      subAreas: ["Cimahi Utara", "Cimahi Tengah", "Cimahi Selatan", "Cihanjuang", "Baros", "Leuwigajah", "Cibabat"],
    },
    {
      slug: "kopo",
      name: "Kopo / Babakan Ciparay",
      displayName: "Kopo & Margahayu",
      region: "Kota & Kab. Bandung",
      arrivalTime: "25-45 menit",
      metaTitle: "Jasa Saluran Mampet Kopo & Margahayu | Klinik Pipa",
      metaDescription:
        "Jasa saluran mampet Kopo, Babakan Ciparay, dan Margahayu tanpa bongkar keramik. Tangani WC, wastafel, dan pipa bocor 24 jam mulai Rp150rb. WA 0898-9890-071.",
      description:
        "Layanan pelancaran saluran mampet dan deteksi pipa bocor bawah keramik 24 jam untuk perumahan, ruko, dan pabrik di Kopo serta Margahayu.",
      localNotes:
        "Kawasan Kopo, Taman Kopo Indah (TKI), Babakan Ciparay, hingga Kopo Sayati memiliki banyak perumahan klaster, gudang, dan usaha kuliner. Tim kami terbiasa melancarkan saluran buangan dapur, got utama, serta melacak pipa bocor tersembunyi tanpa membobok halaman atau lantai keramik secara acak.",
      landmark: "Miko Mall, Taman Kopo Indah, Kopo Sayati, Pasar Caringin",
      subAreas: ["Babakan Ciparay", "Kopo", "Taman Kopo Indah", "Margahayu", "Kopo Sayati", "Sukamenak"],
    },
    {
      slug: "lembang",
      name: "Lembang / Bandung Barat",
      displayName: "Lembang",
      region: "Kabupaten Bandung Barat",
      arrivalTime: "30-50 menit",
      metaTitle: "Jasa Saluran Mampet Lembang 24 Jam | Klinik Pipa",
      metaDescription:
        "Jasa saluran mampet Lembang, Setiabudi Atas, dan Maribaya tanpa bongkar keramik. Tangani WC, pipa bocor vila, dan cuci pipa mulai Rp150rb. WA 0898-9890-071.",
      description:
        "Jasa saluran mampet, deteksi pipa bocor vila dan hunian, serta cuci detox kerak pipa air dingin dan panas di Lembang serta Maribaya.",
      localNotes:
        "Suhu dingin di Lembang membuat minyak dan lemak dapur lebih cepat membeku di dalam pipa pembuangan rumah, kafe, dan vila. Selain pelancaran saluran mampet, kami juga menangani deteksi bocor pada jalur pipa air panas water heater serta pengurasan kerak pipa air pegunungan.",
      landmark: "Alun-Alun Lembang, Floating Market, Setiabudi Atas, Maribaya",
      subAreas: ["Lembang", "Cikole", "Kayuambon", "Jayagiri", "Gudangkahuripan", "Maribaya", "Cikahuripan"],
    },
    {
      slug: "soreang",
      name: "Soreang / Bandung Selatan",
      displayName: "Soreang & Katapang",
      region: "Kabupaten Bandung",
      arrivalTime: "35-55 menit",
      metaTitle: "Jasa Saluran Mampet Soreang & Katapang | Klinik Pipa",
      metaDescription:
        "Jasa saluran mampet Soreang, Katapang, dan Banjaran tanpa bongkar keramik. Tangani WC, wastafel, got, dan pipa bocor 24 jam mulai Rp150rb. WA 0898-9890-071.",
      description:
        "Spesialis pelancaran saluran mampet tanpa bongkar keramik, deteksi pipa bocor PDAM, dan cuci detox pipa di Soreang, Katapang, dan Banjaran.",
      localNotes:
        "Akses Tol Soroja memungkinkan teknisi kami menjangkau Soreang, Katapang, dan Gading Tutuka dengan lebih cepat. Kami melayani pelancaran saluran rumah subsidi maupun klaster, pembersihan got mampet, serta deteksi kebocoran pipa pompa air yang membuat mesin sering hidup-mati sendiri.",
      landmark: "Komplek Pemda Soreang, Tol Soroja, Stadion Si Jalak Harupat",
      subAreas: ["Soreang", "Pamekaran", "Sadu", "Gading Tutuka", "Katapang", "Banjaran"],
    },
    {
      slug: "bojongsoang",
      name: "Bojongsoang / Dayeuhkolot",
      displayName: "Bojongsoang & Dayeuhkolot",
      region: "Kabupaten Bandung",
      arrivalTime: "30-45 menit",
      metaTitle: "Jasa Saluran Mampet Bojongsoang | Klinik Pipa",
      metaDescription:
        "Jasa saluran mampet Bojongsoang, Dayeuhkolot, dan Baleendah tanpa bongkar keramik. Tangani WC, kosan, dan pipa bocor 24 jam mulai Rp150rb. WA 0898-9890-071.",
      description:
        "Penanganan saluran mampet untuk kosan dan rumah tinggal, deteksi pipa bocor pompa air, serta cuci pipa di Bojongsoang dan Dayeuhkolot.",
      localNotes:
        "Sekitar Telkom University, Podomoro Park, dan Dayeuhkolot memiliki kepadatan kos-kosan dan perumahan baru yang tinggi. Masalah WC mampet, saluran kamar mandi lambat surut, hingga pipa air bersih yang keruh dapat kami selesaikan tanpa merusak lantai keramik.",
      landmark: "Telkom University, Buah Batu Square, Podomoro Park",
      subAreas: ["Bojongsoang", "Lengkong", "Cipagalo", "Buahbatu", "Dayeuhkolot", "Baleendah"],
    },
    {
      slug: "batununggal",
      name: "Batununggal / Mengger",
      displayName: "Batununggal & Mengger",
      region: "Kota Bandung",
      arrivalTime: "25-40 menit",
      metaTitle: "Jasa Saluran Mampet Batununggal | Klinik Pipa",
      metaDescription:
        "Jasa saluran mampet Batununggal & Mengger tanpa bongkar keramik. Tangani WC, wastafel, floor drain, dan pipa bocor 24 jam mulai Rp150rb. WA 0898-9890-071.",
      description:
        "Layanan pelancaran saluran mampet, deteksi pipa bocor akustik, dan cuci detox pipa air keran berbau untuk hunian di Batununggal dan Mengger.",
      localNotes:
        "Hunian besar di Komplek Batununggal Indah dan kawasan Soekarno Hatta membutuhkan pengerjaan yang rapi tanpa membongkar lantai granit atau marmer. Mesin spiral fleksibel dan detektor akustik kami bekerja presisi sehingga rumah tetap bersih dan utuh.",
      landmark: "Komplek Batununggal Indah, Jalan Soekarno Hatta, Mengger",
      subAreas: ["Batununggal Indah", "Binong", "Cibangkong", "Gumuruh", "Kacapiring", "Mengger"],
    },
    {
      slug: "pasteur",
      name: "Pasteur / Sukasari",
      displayName: "Pasteur & Sukasari",
      region: "Kota Bandung",
      arrivalTime: "15-30 menit",
      metaTitle: "Jasa Saluran Mampet Pasteur & Sukasari | Klinik Pipa",
      metaDescription:
        "Jasa saluran mampet Pasteur, Setrasari, dan Sukasari tanpa bongkar keramik. Siap layani rumah, hotel, dan resto 24 jam mulai Rp150rb. WA 0898-9890-071.",
      description:
        "Pos reaksi cepat teknisi pelancar saluran mampet untuk rumah, hotel, dan restoran serta deteksi kebocoran pipa tanpa bobok di Pasteur dan Sukasari.",
      localNotes:
        "Lokasi Pasteur, Setrasari, dan Surya Sumantri sangat dekat dari markas teknisi kami di Sukajadi. Baik untuk kebutuhan rumah tangga maupun panggilan darurat hotel, klinik, dan kafe di sekitar Kampus Maranatha, tim kami bisa segera meluncur 24 jam.",
      landmark: "Gerbang Tol Pasteur, Setrasari Mall, Jalan Surya Sumantri, Maranatha",
      subAreas: ["Pasteur", "Setrasari", "Sukasari", "Sarijadi", "Gegerkalong", "Isola", "Surya Sumantri"],
    },
    {
      slug: "cibiru",
      name: "Cibiru / Gedebage",
      displayName: "Cibiru & Gedebage",
      region: "Kota Bandung",
      arrivalTime: "30-50 menit",
      metaTitle: "Jasa Saluran Mampet Cibiru & Gedebage | Klinik Pipa",
      metaDescription:
        "Jasa saluran mampet Cibiru, Panyileukan, dan Gedebage tanpa bongkar keramik. Tangani WC, wastafel, dan pipa bocor 24 jam mulai Rp150rb. WA 0898-9890-071.",
      description:
        "Jasa pelancar saluran got dan wastafel mampet, cuci detox pipa air bersih, serta deteksi pipa bocor di Cibiru, Panyileukan, dan Gedebage.",
      localNotes:
        "Pertumbuhan klaster modern di Gedebage, Summarecon Bandung, hingga perumahan padat di Panyileukan dan Cibiru menuntut penanganan pipa yang aman bagi instalasi baru maupun lama. Kami siap menangani saluran dapur, kamar mandi, bak kontrol got, hingga kebocoran pipa tanam.",
      landmark: "Bundaran Cibiru, UIN Sunan Gunung Djati, Stadion GBLA, Summarecon Bandung",
      subAreas: ["Cibiru", "Cipadung", "Palasari", "Pasirbiru", "Panyileukan", "Gedebage", "Summarecon Bandung"],
    },
    {
      slug: "padalarang",
      name: "Padalarang / KBP",
      displayName: "Padalarang & KBP",
      region: "Kabupaten Bandung Barat",
      arrivalTime: "30-50 menit",
      metaTitle: "Jasa Saluran Mampet Padalarang & KBP | Klinik Pipa",
      metaDescription:
        "Jasa saluran mampet Padalarang & Kota Baru Parahyangan tanpa bongkar keramik. Tangani WC, wastafel, dan pipa bocor 24 jam mulai Rp150rb. WA 0898-9890-071.",
      description:
        "Jasa saluran mampet tanpa bongkar keramik, deteksi pipa bocor sensor akustik, dan cuci detox pipa air bersih untuk rumah serta ruko di Padalarang dan Kota Baru Parahyangan.",
      localNotes:
        "Kawasan Kota Baru Parahyangan (KBP), Tagog Padalarang, Cimareme, hingga sekitar Stasiun Whoosh Padalarang didominasi hunian klaster modern dan area komersial yang keramiknya sangat disayangkan jika harus dibobok saat pipa bermasalah. Selain sumbatan lemak wastafel dan WC, wilayah Padalarang juga kerap mengalami penumpukan kerak kapur di pipa air bersih. Teknisi kami meluncur cepat via akses Tol Padalarang dan jalur Cimahi membawa mesin spiral, sensor akustik, dan alat hydro flushing.",
      landmark: "Kota Baru Parahyangan (KBP), Stasiun Whoosh Padalarang, IKEA KBP, Tagog Padalarang",
      subAreas: [
        "Kota Baru Parahyangan (KBP)",
        "Tagog Padalarang",
        "Kertamulya",
        "Kertajaya",
        "Ciburuy",
        "Cimareme",
        "Ngamprah",
        "Cipendeuy",
      ],
    },
  ] as AreaInfo[],
  services: [
    {
      id: "pelancaran-saluran-mampet",
      name: "Jasa Saluran Mampet Bandung",
      heading: "Jasa Saluran Mampet Bandung 24 Jam",
      subheading: "Pelancaran WC, Wastafel, & Got Tanpa Bongkar Keramik",
      shortDesc: "Jasa saluran mampet Bandung terdekat untuk pelancaran wastafel, WC, floor drain, dan got 24 jam tanpa bongkar keramik.",
      fullDesc:
        "Jasa saluran mampet Bandung dengan mesin spiral fleksibel untuk mengikis lemak keras, rambut, dan sumbatan benda asing di pipa pembuangan. Pengerjaan dilakukan dari lubang saluran yang sudah ada tanpa membongkar keramik, lalu diuji aliran deras di depan pemilik rumah.",
      iconName: "FaTools",
      price: "Mulai Rp150.000",
      features: [
        "Mengikis lemak & sumbatan tanpa bongkar keramik",
        "Mesin Spiral Heavy-Duty mengikuti belokan pipa",
        "Uji siram air deras bergaransi lancar",
        "Siap panggil 24 jam di Bandung & Cimahi",
      ],
    },
    {
      id: "deteksi-pipa-bocor",
      name: "Jasa Deteksi Pipa Bocor & Perbaikan",
      heading: "Jasa Deteksi Pipa Bocor Bandung",
      subheading: "Pelacakan Akustik & Thermal Tanpa Bobok Keramik",
      shortDesc: "Pelacakan akurat titik pipa bocor di dinding atau bawah lantai menggunakan sensor akustik & thermal imaging tanpa bobok acak.",
      fullDesc:
        "Tagihan air melonjak atau tembok sering rembes? Jasa deteksi pipa bocor Bandung melacak posisi pasti pipa bocor halus di bawah lantai beton atau dinding, lalu memperbaiki titiknya secara presisi tanpa merusak lantai rumah.",
      iconName: "FaSearchLocation",
      price: "Mulai Rp650.000",
      features: [
        "Teknologi Acoustic Leak Locator & Thermal Camera",
        "Akurasi titik bocor hingga 99%",
        "Layanan perbaikan & penambalan pipa bocor",
        "Laporan posisi titik kerusakan presisi",
      ],
    },
    {
      id: "detox-pipa-kotor",
      name: "Jasa Cuci Detox Pipa Air Bersih",
      heading: "Jasa Cuci Detox Pipa Air Bandung",
      subheading: "Pembersihan Kerak Pipa & Bio-Film Tanpa Bahan Kimia",
      shortDesc: "Detox pipa air Bandung untuk kuras kerak, bio-film, lumpur, dan cacing di instalasi air rumah. Cuci pipa sampai keran kembali jernih.",
      fullDesc:
        "Air keran keruh, kuning, berbau, atau mengalir kecil? Detox pipa air Bandung menguras kerak dan kuman di sepanjang instalasi pipa air bersih. Cuci pipa ini aman, tanpa bahan kimia berbahaya, dan air bisa langsung digunakan.",
      iconName: "FaBroom",
      price: "Mulai Rp450.000",
      features: [
        "Pembersihan kerak & bio-film cacing tanpa kimia berbahaya",
        "Teknologi Hydro Pressure Flushing modern",
        "Aliran air keran kembali lancar & jernih",
        "Menjaga kualitas air bersih kesehatan keluarga",
      ],
    },
    {
      id: "inspeksi-kamera-pipa",
      name: "Inspeksi Visual Kamera Endoskop Pipa",
      heading: "Inspeksi Visual Kamera Endoskop Pipa",
      subheading: "Deteksi Kerusakan & Sumbatan dari Dalam Saluran",
      shortDesc: "Pemeriksaan kondisi dalam pipa menggunakan kamera kabel endoskop HD untuk mendeteksi retakan, patahan, & sumbatan pipa.",
      fullDesc:
        "Memvisualisasikan kondisi riil bagian dalam pipa buangan maupun air bersih secara real-time. Mengetahui posisi pasti sumbatan keras, patahan pipa, atau pergeseran sambungan elbow.",
      iconName: "FaEye",
      price: "Mulai Rp150.000",
      features: [
        "Kamera kabel flexible HD waterproof",
        "Layar monitor langsung di lokasi",
        "Mengetahui struktur kerusakan secara pasti",
        "Rekomendasi tindakan perbaikan yang tepat",
      ],
    },
  ] as ServiceInfo[],
  advantages: [
    {
      title: "Mesin Spiral Tanpa Bongkar Keramik",
      desc: "Jasa saluran mampet Bandung menggunakan kabel spiral baja fleksibel yang masuk lewat afur, floor drain, atau kloset tanpa merusak lantai.",
      icon: "FaTools",
    },
    {
      title: "Teknologi Sensor Akustik & Thermal",
      desc: "Menemukan lokasi pasti pipa bocor tersembunyi di bawah lantai atau balik tembok tanpa perlu membongkar seluruh ruangan.",
      icon: "FaSearchLocation",
    },
    {
      title: "Pencucian Pipa Hydro Detox Aman",
      desc: "Membersihkan endapan cacing, lumpur, & kerak air tanpa bahan kimia keras yang merusak pipa PVC atau membahayakan kesehatan.",
      icon: "FaBroom",
    },
    {
      title: "Layanan Siaga 24 Jam Bandung",
      desc: "Tim teknisi berpengalaman siap meluncur ke lokasi rumah, gedung, resto, atau ruko di seluruh area Bandung & sekitarnya.",
      icon: "FaClock",
    },
  ],
};
