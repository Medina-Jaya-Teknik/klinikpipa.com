import { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { generateAreaPageGraphSchema } from "@/lib/schema";
import {
  FaMapMarkerAlt,
  FaWhatsapp,
  FaPhoneAlt,
  FaSearchLocation,
  FaBroom,
  FaTools,
  FaCheckCircle,
  FaClock,
  FaChevronRight,
} from "react-icons/fa";
import Link from "next/link";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";

interface AreaPageProps {
  params: Promise<{
    area: string;
  }>;
}

export async function generateStaticParams() {
  return siteConfig.areas.map((area) => ({
    area: area.slug,
  }));
}

export async function generateMetadata({ params }: AreaPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const areaData = siteConfig.areas.find((a) => a.slug === resolvedParams.area);

  if (!areaData) {
    return {
      title: "Area Tidak Ditemukan",
    };
  }

  const pageUrl = `${siteConfig.domain}/kota/${areaData.slug}`;
  const ogImageUrl = `${siteConfig.domain}/images/layanan-saluran-mampet.webp`;
  const lowerName = areaData.displayName.toLowerCase();

  return {
    title: {
      absolute: areaData.metaTitle,
    },
    description: areaData.metaDescription,
    keywords: [
      `jasa saluran mampet ${lowerName}`,
      `deteksi pipa bocor ${lowerName}`,
      `pelancar wc mampet ${lowerName}`,
      `cuci detox pipa ${lowerName}`,
      `saluran wastafel mampet ${lowerName}`,
      `tukang pipa ${lowerName}`,
      ...areaData.subAreas.slice(0, 4).map((sub) => `saluran mampet ${sub.toLowerCase()}`),
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: areaData.metaTitle,
      description: areaData.metaDescription,
      url: pageUrl,
      siteName: siteConfig.name,
      locale: "id_ID",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 675,
          alt: `Jasa Saluran Mampet ${areaData.displayName} - ${siteConfig.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: areaData.metaTitle,
      description: areaData.metaDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function AreaPage({ params }: AreaPageProps) {
  const resolvedParams = await params;
  const areaData = siteConfig.areas.find((a) => a.slug === resolvedParams.area);

  if (!areaData) {
    notFound();
  }

  const isBandungHub = areaData.slug === "bandung";
  const locationBadge = isBandungHub
    ? `Cakupan Wilayah: ${areaData.displayName}, ${areaData.region}`
    : `Area Layanan: ${areaData.displayName}, ${areaData.region}`;

  const areaFaqs = [
    {
      question: `Apakah Klinik Pipa melayani jasa saluran mampet di ${areaData.displayName} tanpa bongkar keramik?`,
      answer: `Ya. Teknisi kami melancarkan WC mampet, wastafel dapur penuh lemak, floor drain kamar mandi, dan saluran got di ${areaData.displayName} menggunakan mesin kabel spiral fleksibel tanpa membongkar lantai keramik.`,
    },
    {
      question: `Berapa lama estimasi teknisi tiba di wilayah ${areaData.displayName}?`,
      answer: `Untuk panggilan di sekitar ${areaData.displayName} (${areaData.landmark}), estimasi teknisi tiba di lokasi adalah ${areaData.arrivalTime} setelah jadwal dikonfirmasi via WhatsApp.`,
    },
    {
      question: `Berapa tarif jasa saluran mampet dan deteksi pipa bocor di ${areaData.displayName}?`,
      answer: `Tarif pelancaran wastafel atau floor drain mampet mulai Rp150.000, kloset WC mulai Rp180.000, cuci detox pipa air bersih mulai Rp450.000, dan deteksi pipa bocor sensor akustik mulai Rp650.000. Estimasi biaya disampaikan di awal sebelum pengerjaan dimulai.`,
    },
    {
      question: `Apakah pengerjaan deteksi pipa bocor dan cuci pipa di ${areaData.displayName} aman untuk instalasi rumah?`,
      answer: `Ya. Pelacakan kebocoran memakai sensor akustik dan kamera thermal tanpa pembobokan acak, sedangkan cuci detox pipa menggunakan dorongan air dan udara bertekanan (hydro flushing) tanpa bahan kimia keras sehingga aman bagi pipa PVC.`,
    },
  ];

  const graphSchema = generateAreaPageGraphSchema(
    {
      displayName: areaData.displayName,
      slug: areaData.slug,
      region: areaData.region,
      description: areaData.description,
      subAreas: areaData.subAreas,
    },
    areaFaqs
  );

  const waUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Halo Klinik Pipa, saya butuh layanan saluran mampet, deteksi pipa bocor, atau cuci pipa di area ${areaData.displayName}.`
  )}`;

  const tariffRows = [
    { item: "Pelancaran Wastafel Dapur / Floor Drain", price: "Mulai Rp150.000", method: "Mesin Spiral Fleksibel" },
    { item: "Pelancaran Kloset WC Duduk / Jongkok", price: "Mulai Rp180.000", method: "Auger Kloset & Spiral" },
    { item: "Pelancaran Pipa Got / Talang Utama", price: "Mulai Rp200.000", method: "Mesin Spiral Torsi Tinggi" },
    { item: "Cuci Detox Pipa Air Bersih (Hydro Flushing)", price: "Mulai Rp450.000", method: "Tekanan Air Tanpa Kimia" },
    { item: "Deteksi Titik Pipa Bocor Tersembunyi", price: "Mulai Rp650.000", method: "Sensor Akustik & Thermal" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema) }}
      />

      {/* Hero Header Area */}
      <section className="pt-28 sm:pt-32 pb-16 bg-gradient-hero-bright text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-center lg:text-left">
          {/* Visible Breadcrumb (Matches BreadcrumbList JSON-LD) */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs font-semibold text-slate-600"
          >
            <Link href="/" className="hover:text-sky-700 transition-colors">
              Beranda
            </Link>
            <FaChevronRight className="text-[10px] text-slate-400" />
            <Link href="/#area" className="hover:text-sky-700 transition-colors">
              Area Layanan
            </Link>
            <FaChevronRight className="text-[10px] text-slate-400" />
            <span className="text-slate-900 font-bold" aria-current="page">
              {areaData.displayName}
            </span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-300 text-sky-900 text-xs font-bold">
            <FaMapMarkerAlt />
            <span>{locationBadge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-slate-900">
            {isBandungHub ? (
              <>
                Cakupan Layanan Saluran Mampet{" "}
                <span className="text-gradient-vibrant">{areaData.displayName}</span> 24 Jam
              </>
            ) : (
              <>
                Jasa Saluran Mampet{" "}
                <span className="text-gradient-vibrant">{areaData.displayName}</span> Tanpa Bongkar
              </>
            )}
          </h1>

          <p className="text-slate-700 text-base sm:text-lg max-w-3xl mx-auto lg:mx-0 leading-relaxed font-medium">
            {areaData.description} Teknisi kami siaga 24 jam dengan estimasi tiba{" "}
            <strong className="text-slate-900">{areaData.arrivalTime}</strong>, membawa mesin spiral fleksibel, sensor akustik, dan alat hydro flushing.
          </p>

          {/* Operational Facts */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
            <span className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-xs font-bold shadow-xs inline-flex items-center gap-2">
              <FaCheckCircle className="text-emerald-600" /> Tanpa Bongkar Keramik
            </span>
            <span className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-xs font-bold shadow-xs inline-flex items-center gap-2">
              <FaClock className="text-sky-600" /> Estimasi Tiba {areaData.arrivalTime}
            </span>
            <span className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-xs font-bold shadow-xs inline-flex items-center gap-2">
              <FaTools className="text-amber-600" /> Mulai Rp150.000
            </span>
          </div>

          {/* Action buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base shadow-xl shadow-emerald-600/30 pulse-button"
            >
              <FaWhatsapp className="text-2xl" />
              <span>Pesan Teknisi Area {areaData.displayName}</span>
            </a>

            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-7 py-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 font-extrabold text-base border border-slate-300 shadow-sm"
            >
              <FaPhoneAlt className="text-sky-600" />
              <span>Hotline: {siteConfig.phone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Area Services & Local Coverage */}
      <section className="py-16 bg-white text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Services Available in Area */}
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Layanan Pipa yang Tersedia di {areaData.displayName}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Satu armada teknisi kami membawa peralatan lengkap untuk menangani saluran pembuangan mampet, pelacakan pipa bocor, hingga pengurasan kerak pipa air bersih.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center">
                      <FaTools className="text-2xl" />
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                      Mulai Rp150.000
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Saluran Mampet {areaData.displayName}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    Pelancaran WC duduk/jongkok, wastafel dapur penuh lemak, floor drain kamar mandi, dan got tersumbat di {areaData.displayName} memakai mesin kawat spiral tanpa membongkar keramik.
                  </p>
                </div>
                <Link
                  href="/layanan/saluran-mampet-bandung"
                  className="pt-2 text-xs font-bold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1"
                >
                  <span>Detail metode saluran mampet</span>
                  <FaChevronRight className="text-[10px]" />
                </Link>
              </div>

              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center">
                      <FaSearchLocation className="text-2xl" />
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 border border-sky-200">
                      Mulai Rp650.000
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Deteksi Pipa Bocor {areaData.displayName}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    Pelacakan posisi pasti kebocoran pipa air PDAM atau pompa pendorong di balik tembok dan bawah lantai wilayah {areaData.displayName} memakai sensor akustik geofon dan kamera thermal.
                  </p>
                </div>
                <Link
                  href="/layanan/deteksi-pipa-bocor-bandung"
                  className="pt-2 text-xs font-bold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1"
                >
                  <span>Detail metode deteksi bocor</span>
                  <FaChevronRight className="text-[10px]" />
                </Link>
              </div>

              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      <FaBroom className="text-2xl" />
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                      Mulai Rp450.000
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Cuci Detox Pipa {areaData.displayName}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    Menguras kerak kapur, endapan lumpur, lumut, dan cacing di jalur pipa air bersih rumah wilayah {areaData.displayName} memakai hydro pressure flushing tanpa bahan kimia keras.
                  </p>
                </div>
                <Link
                  href="/layanan"
                  className="pt-2 text-xs font-bold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1"
                >
                  <span>Lihat semua layanan pipa</span>
                  <FaChevronRight className="text-[10px]" />
                </Link>
              </div>
            </div>
          </div>

          {/* Local Context & Sub-Area Coverage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-sky-50/70 border border-sky-200 space-y-5">
              <div className="space-y-2">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Jangkauan Kawasan & Karakter Penanganan di {areaData.displayName}
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {areaData.localNotes}
                </p>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-sky-900">
                  Titik & Kawasan Prioritas yang Dilayani:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {areaData.subAreas.map((sub) => (
                    <span
                      key={sub}
                      className="px-3 py-1.5 rounded-xl bg-white border border-sky-200 text-xs font-semibold text-slate-800"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-xs text-sky-950 font-medium pt-1">
                <strong>Patokan sekitar:</strong> {areaData.landmark}. Estimasi kedatangan teknisi{" "}
                <strong>{areaData.arrivalTime}</strong> sesuai kondisi lalu lintas.
              </p>
            </div>

            {/* Transparent Price Table */}
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="space-y-1">
                <h2 className="text-xl font-extrabold text-slate-900">
                  Estimasi Biaya di {areaData.displayName}
                </h2>
                <p className="text-xs text-slate-600">
                  Tarif transparan disampaikan sebelum teknisi bekerja di lokasi.
                </p>
              </div>

              <div className="divide-y divide-slate-200 border-t border-slate-200">
                {tariffRows.map((row) => (
                  <div key={row.item} className="py-3 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xs font-bold text-slate-900">{row.item}</h3>
                      <p className="text-[11px] text-slate-500">{row.method}</p>
                    </div>
                    <span className="text-xs font-extrabold text-emerald-700 whitespace-nowrap">
                      {row.price}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/blog/biaya-jasa-saluran-mampet-bandung"
                  className="text-xs font-bold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1"
                >
                  <span>Baca rincian lengkap biaya saluran mampet</span>
                  <FaChevronRight className="text-[10px]" />
                </Link>
              </div>
            </div>
          </div>

          {/* Pillar Services Internal Links */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-emerald-400">
              Panduan & Halaman Layanan Utama Klinik Pipa
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <Link
                href="/layanan/saluran-mampet-bandung"
                className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition-all block space-y-1"
              >
                <strong className="block text-white font-bold">Pelancaran Saluran Mampet</strong>
                <span className="text-slate-300">Detail alat mesin spiral untuk WC, wastafel, dan got.</span>
              </Link>
              <Link
                href="/layanan/deteksi-pipa-bocor-bandung"
                className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition-all block space-y-1"
              >
                <strong className="block text-white font-bold">Deteksi Pipa Bocor Akustik</strong>
                <span className="text-slate-300">Pelacakan titik bocor geofon dan kamera thermal.</span>
              </Link>
              <Link
                href="/layanan"
                className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition-all block space-y-1"
              >
                <strong className="block text-white font-bold">Cuci Detox & Kamera Pipa</strong>
                <span className="text-slate-300">Hydro flushing pipa air bersih dan endoskop HD.</span>
              </Link>
              <Link
                href="/kontak"
                className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition-all block space-y-1"
              >
                <strong className="block text-white font-bold">Kontak & Lokasi Pos Teknisi</strong>
                <span className="text-slate-300">Hotline 24 jam dan peta jangkauan Bandung Raya.</span>
              </Link>
            </div>
          </div>

          {/* Area Navigation Links */}
          <div className="pt-8 border-t border-slate-200 space-y-4">
            <h2 className="text-sm font-bold text-slate-700">
              Area Pelayanan Lain di Bandung Raya & Cimahi:
            </h2>
            <div className="flex flex-wrap gap-2">
              {siteConfig.areas.map((otherArea) => (
                <Link
                  key={otherArea.slug}
                  href={`/kota/${otherArea.slug}`}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    otherArea.slug === areaData.slug
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                      : "bg-slate-100 hover:bg-sky-100 text-slate-700 hover:text-sky-800 border-slate-200"
                  }`}
                >
                  {otherArea.displayName}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQSection
        faqs={areaFaqs}
        heading={`Pertanyaan Umum Layanan Pipa di ${areaData.displayName}`}
        subtitle={`Informasi estimasi waktu tiba, tarif, dan metode pengerjaan tanpa bongkar untuk wilayah ${areaData.displayName} (${areaData.region}).`}
      />
      <CTASection
        badgeText={`Teknisi Siaga 24 Jam Area ${areaData.displayName}`}
        heading={`Saluran Mampet atau Pipa Bocor di ${areaData.displayName}?`}
        description={`Tim Klinik Pipa siap meluncur ke ${areaData.displayName} dan sekitarnya dengan estimasi tiba ${areaData.arrivalTime}. Pengerjaan rapi tanpa bongkar keramik dan bergaransi lancar.`}
        waMessage={`Halo Klinik Pipa, saya butuh layanan saluran mampet atau deteksi pipa bocor di area ${areaData.displayName}.`}
      />
    </>
  );
}
