export interface AreaInfo {
  slug: string;
  name: string;
  description?: string;
  landmark?: string;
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
    "Klinik Pipa Bandung melayani saluran mampet deteksi pipa bocor dan cuci detox pipa air bersih 24 jam tanpa bongkar keramik hubungi ☎️ 0898 9890 071",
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
      description: "Pusat layanan jasa saluran mampet Bandung, deteksi pipa bocor tersembunyi, dan detox pipa air bersih 24 jam.",
      landmark: "Alun-Alun Bandung, Gedung Sate, Pasupati",
    },
    {
      slug: "sukajadi",
      name: "Sukajadi",
      description: "Jasa saluran mampet, deteksi titik pipa bocor, dan pencucian kerak pipa air untuk rumah serta usaha area Sukajadi & PVJ.",
      landmark: "Paris Van Java, Pasteur, Gunung Batu",
    },
    {
      slug: "cicendo",
      name: "Cicendo",
      description: "Pos siaga teknisi pelancar saluran mampet, deteksi pipa bocor akustik, dan detox pipa kotor tanpa bobok area Cicendo.",
      landmark: "Stasiun Bandung, Rajawali, Pasirkaliki",
    },
    {
      slug: "buah-batu",
      name: "Buah Batu",
      description: "Jasa saluran mampet WC/wastafel, deteksi pipa bocor PDAM, dan flushing detox pipa kotor area Buah Batu & Batununggal.",
      landmark: "Passer Kalapa, Batununggal, Terusan Buah Batu",
    },
    {
      slug: "antapani",
      name: "Antapani",
      description: "Pelancaran saluran mampet, deteksi pipa bocor halus di dinding, dan cuci kerak pipa air tanpa merusak lantai Antapani.",
      landmark: "Gasibu Antapani, Terusan Jakarta",
    },
    {
      slug: "arcamanik",
      name: "Arcamanik",
      description: "Jasa saluran mampet, pelacakan titik pipa bocor, dan detox instalasi pipa air bersih rumah area Arcamanik & Sukamiskin.",
      landmark: "SOR Arcamanik, Pacantel, Cisaranten",
    },
    {
      slug: "dago",
      name: "Dago / Coblong",
      description: "Jasa saluran mampet, deteksi kebocoran pipa, dan detox instalasi air kosan, resto, serta hunian Dago dan Dipatiukur.",
      landmark: "ITB, Simpang Dago, Dago Pakar",
    },
    {
      slug: "cileunyi",
      name: "Cileunyi",
      description: "Layanan pelancar saluran mampet, deteksi kebocoran pipa tersembunyi, dan detox pipa kotor wilayah Cileunyi & Jatinangor.",
      landmark: "Gerbang Tol Cileunyi, Ubertos, Cibiru",
    },
    {
      slug: "ujungberung",
      name: "Ujungberung",
      description: "Jasa saluran mampet tanpa bongkar, pelacakan pipa bocor, dan detox pipa air keran keruh area Ujungberung.",
      landmark: "Alun-Alun Ujungberung, AH Nasution",
    },
    {
      slug: "cimahi",
      name: "Cimahi",
      description: "Jasa saluran mampet bergaransi, deteksi pipa bocor, dan hydro detox pipa air kotor area Kota Cimahi & sekitarnya.",
      landmark: "Alun-Alun Cimahi, Leuwigajah, Cihanjuang",
    },
    {
      slug: "kopo",
      name: "Kopo / Babakan Ciparay",
      description: "Layanan darurat deteksi pipa bocor bawah keramik & pelancaran saluran mampet area Kopo, Margahayu & sekitarnya 24 jam.",
      landmark: "Miko Mall, Kopo Sayati, Terusan Kopo, Pasar Caringin",
    },
    {
      slug: "lembang",
      name: "Lembang / Bandung Barat",
      description: "Jasa deteksi pipa air bocor villa & hunian serta detox kerak pipa air dingin/panas area Lembang & Maribaya.",
      landmark: "Floating Market, Alun-Alun Lembang, Setiabudi Atas, Maribaya",
    },
    {
      slug: "soreang",
      name: "Soreang / Bandung Selatan",
      description: "Spesialis deteksi kebocoran pipa air PDAM & pelancar saluran mampet tanpa bongkar di Soreang, Banjaran & Katapang.",
      landmark: "Stadion Si Jalak Harupat, Komplek Pemda Soreang, Tol Soroja",
    },
    {
      slug: "bojongsoang",
      name: "Bojongsoang / Dayeuhkolot",
      description: "Penanganan saluran mampet kosan/rumah tinggal & deteksi pipa bocor pompa air wilayah Bojongsoang & Baleendah.",
      landmark: "Telkom University, Buah Batu Square, Podomoro Park",
    },
    {
      slug: "batununggal",
      name: "Batununggal / Mengger",
      description: "Layanan profesional deteksi pipa bocor akustik, detox pipa keran berbau & pelancaran wastafel mampet Batununggal.",
      landmark: "Komplek Batununggal Indah, Soekarno Hatta, Mengger",
    },
    {
      slug: "pasteur",
      name: "Pasteur / Sukasari",
      description: "Pos reaksi cepat teknisi pelancar pipa mampet restoran/hotel & deteksi kebocoran pipa tanpa bobok area Pasteur.",
      landmark: "Gerbang Tol Pasteur, Setrasari, Surya Sumantri, Maranatha",
    },
    {
      slug: "cibiru",
      name: "Cibiru / Gedebage",
      description: "Jasa pelancar saluran got mampet, cuci pipa air bersih & deteksi pipa bocor area Cibiru, Panyileukan & Gedebage.",
      landmark: "Bundaran Cibiru, UIN Sunan Gunung Djati, Stadion GBLA, Summarecon",
    },
    {
      slug: "padalarang",
      name: "Padalarang / KBP",
      description: "Layanan deteksi pipa bocor tersembunyi & pembersihan saluran pembuangan mampet area Padalarang & Kota Baru Parahyangan.",
      landmark: "Stasiun Whoosh Padalarang, Kota Baru Parahyangan, Tagog Padalarang",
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
