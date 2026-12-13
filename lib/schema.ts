import { siteConfig } from "@/config/site";

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Plumber",
    "@id": `${siteConfig.domain}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.domain,
    logo: `${siteConfig.domain}/logo%20landscape.png`,
    image: [
      `${siteConfig.domain}/logo%20dan%20nama.png`,
      `${siteConfig.domain}/images/hero-banner.webp`,
    ],
    telephone: siteConfig.phone,
    priceRange: siteConfig.priceRange,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.province,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.address.geo.latitude,
      longitude: siteConfig.address.geo.longitude,
    },
    serviceArea: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: siteConfig.address.geo.latitude,
        longitude: siteConfig.address.geo.longitude,
      },
      geoRadius: "35000",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: siteConfig.rating.ratingValue,
      reviewCount: siteConfig.rating.reviewCount,
      bestRating: siteConfig.rating.bestRating,
      worstRating: "1",
    },
    review: [
      {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "Bambang Sudrajat",
        },
        datePublished: "2026-10-18",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
        reviewBody:
          "Titik pipa bocor di bawah keramik teras langsung ketemu dalam 45 menit pakai alat sensor akustik. Hanya bongkar 1 keramik, tagihan PDAM langsung normal kembali!",
      },
      {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "Rina Kusuma Dewi",
        },
        datePublished: "2026-11-04",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
        reviewBody:
          "Air keran di rumah kuning dan berbau besi. Setelah di-detox hydro flushing oleh Klinik Pipa, keluar kerak hitam banyak sekali. Sekarang airnya super jernih dan lancar.",
      },
      {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "Hendrik Gunawan",
        },
        datePublished: "2026-11-10",
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
        reviewBody:
          "Wastafel restoran kami mampet lemak tebal. Teknisi datang 30 menit ke lokasi Sukajadi dan lancar pakai mesin kawat spiral tanpa bongkar pipa. Mantap dan bergaransi.",
      },
    ],
    currenciesAccepted: "IDR",
    paymentAccepted: ["Cash", "Transfer Bank", "QRIS"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      contactType: "customer service",
      areaServed: "ID",
      availableLanguage: ["Indonesian"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    },
    knowsAbout: [
      "Jasa Saluran Mampet Bandung",
      "Pelancaran Saluran Mampet",
      "Pelancar Kloset WC Mampet",
      "Wastafel Dapur Mampet",
      "Rigid Spiral Rooter",
      "Hydro Jetting",
      "Deteksi Pipa Bocor",
      "Detox Pipa Air Bersih",
      "Pembersihan Kerak Pipa",
      "Plumbing",
      "Kamera Endoskop Pipa",
      "Acoustic Leak Locator",
      "Thermal Camera Pipe Inspection",
      "Hydro Pressure Flushing",
    ],
    potentialAction: {
      "@type": "CommunicateAction",
      target: `https://wa.me/${siteConfig.whatsappNumber}`,
      name: "Konsultasi Cepat via WhatsApp 24 Jam",
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "p.text-slate-700", "p.text-slate-600"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Layanan Spesialis Klinik Pipa",
      itemListElement: siteConfig.services.map((s, idx) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          description: s.shortDesc,
        },
        position: idx + 1,
      })),
    },
    areaServed: siteConfig.areas.map((a) => ({
      "@type": "AdministrativeArea",
      name: a.slug === "bandung" ? "Kota Bandung, Jawa Barat" : `${a.displayName}, ${a.region}`,
    })),
    sameAs: [
      `https://wa.me/${siteConfig.whatsappNumber}`,
    ],
  };
}

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.domain}/#website`,
    url: siteConfig.domain,
    name: siteConfig.name,
    alternateName: [siteConfig.legalName, "klinikpipa.com"],
    description: siteConfig.description,
    inLanguage: "id-ID",
    publisher: {
      "@id": `${siteConfig.domain}/#organization`,
    },
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${siteConfig.domain}${item.url}`,
    })),
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export interface ServiceOfferInput {
  name: string;
  description: string;
  price: string;
}

export function generateServiceSchema(
  serviceName?: string,
  serviceDesc?: string,
  url?: string,
  customOffers?: ServiceOfferInput[]
) {
  const serviceUrl = url || `${siteConfig.domain}/layanan`;
  const offersList =
    customOffers && customOffers.length > 0
      ? customOffers
      : siteConfig.services.map((svc) => ({
          name: svc.heading,
          description: svc.shortDesc,
          price: svc.price.replace(/[^0-9]/g, "") || "150000",
        }));

  const numericPrices = offersList
    .map((o) => Number(o.price.replace(/[^0-9]/g, "")))
    .filter((n) => !Number.isNaN(n) && n > 0);
  const lowPrice = numericPrices.length > 0 ? String(Math.min(...numericPrices)) : "150000";
  const highPrice = numericPrices.length > 0 ? String(Math.max(...numericPrices)) : "850000";

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}/#service`,
    name: serviceName || "Jasa Saluran Mampet Bandung & Deteksi Pipa Bocor",
    serviceType: serviceName || "Jasa Saluran Mampet Bandung, Deteksi Pipa Bocor & Cuci Detox Pipa",
    provider: {
      "@id": `${siteConfig.domain}/#organization`,
    },
    areaServed: [
      {
        "@type": "City",
        name: "Bandung",
      },
      {
        "@type": "City",
        name: "Cimahi",
      },
      {
        "@type": "AdministrativeArea",
        name: "Bandung Raya",
      },
    ],
    description:
      serviceDesc ||
      "Jasa saluran mampet Bandung 24 jam tanpa bongkar keramik, deteksi pipa bocor akustik & thermal, serta cuci detox pipa air bersih bergaransi.",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "IDR",
      lowPrice,
      highPrice,
      offerCount: String(offersList.length),
      offers: offersList.map((svc) => ({
        "@type": "Offer",
        name: svc.name,
        description: svc.description,
        priceCurrency: "IDR",
        price: svc.price.replace(/[^0-9]/g, "") || "150000",
        url: serviceUrl,
        availability: "https://schema.org/InStock",
      })),
    },
  };
}

export function generateHowToSchema(data: {
  name: string;
  description: string;
  totalTime?: string;
  steps: { name: string; text: string; image?: string }[];
  tools?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: data.name,
    description: data.description,
    totalTime: data.totalTime || "PT15M",
    tool: (data.tools || []).map((tool) => ({
      "@type": "HowToTool",
      name: tool,
    })),
    step: data.steps.map((step, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: step.name,
      text: step.text,
      image: step.image ? `${siteConfig.domain}${step.image}` : undefined,
    })),
  };
}

export function generateArticleSchema(article: {
  title: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  slug: string;
  author?: string;
  image?: string;
  keywords?: string[];
  wordCount?: number;
}) {
  const imageUrl = article.image
    ? article.image.startsWith("http")
      ? article.image
      : `${siteConfig.domain}${article.image}`
    : `${siteConfig.domain}/logo%20landscape.png`;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: imageUrl,
    inLanguage: "id-ID",
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.domain}/blog/${article.slug}`,
    },
    keywords: article.keywords ? article.keywords.join(", ") : undefined,
    wordCount: article.wordCount,
    author: {
      "@type": "Person",
      name: article.author || "Tim Ahli Klinik Pipa",
      jobTitle: "Spesialis Deteksi Kebocoran & Pemipaan",
      worksFor: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.domain,
      },
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.domain,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.domain}/logo%20landscape.png`,
      },
    },
  };
}

export interface ReviewData {
  name: string;
  datePublished: string;
  ratingValue: string;
  reviewBody: string;
}

const defaultReviews: ReviewData[] = [
  {
    name: "Hendrik Gunawan",
    datePublished: "2026-11-10",
    ratingValue: "5",
    reviewBody:
      "Wastafel dapur dan pipa pembuangan mampet total lemak membatu. Panggil Klinik Pipa langsung tiba 30 menit ke lokasi. Dilancarkan tuntas pakai mesin kawat spiral baja tanpa bongkar keramik sedikitpun. Bergaransi!",
  },
  {
    name: "Ibu Maya Sartika",
    datePublished: "2026-11-14",
    ratingValue: "5",
    reviewBody:
      "Kloset WC mampet berhari-hari sudah dicoba soda api tetap macet. Panggil tim Klinik Pipa jam 9 malam langsung datang cepat, 30 menit pengerjaan langsung plong lancar tanpa bongkar!",
  },
  {
    name: "Bpk. Dedi Supriadi",
    datePublished: "2026-11-18",
    ratingValue: "5",
    reviewBody:
      "Saluran got kamar mandi meluap saat hujan lebat. Dikerjakan profesional dengan kawat rooter rigid tanpa bongkar ubin keramik. Aliran air langsung deras kembali. Sangat memuaskan!",
  },
];

export function generatePlumberServiceSchema(data: {
  name: string;
  description: string;
  url: string;
  image?: string;
  reviews?: ReviewData[];
}) {
  const imageUrl = data.image
    ? data.image.startsWith("http")
      ? data.image
      : `${siteConfig.domain}${data.image}`
    : `${siteConfig.domain}/images/layanan-saluran-mampet.webp`;

  const reviewsToUse = data.reviews && data.reviews.length > 0 ? data.reviews : defaultReviews;

  return {
    "@context": "https://schema.org",
    "@type": "Plumber",
    "@id": `${data.url}#plumber`,
    name: `${siteConfig.name} - ${data.name}`,
    alternateName: data.name,
    description: data.description,
    url: data.url,
    telephone: siteConfig.phoneRaw,
    priceRange: siteConfig.priceRange,
    image: imageUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.province,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.address.geo.latitude,
      longitude: siteConfig.address.geo.longitude,
    },
    areaServed: siteConfig.areas.map((a) => ({
      "@type": "AdministrativeArea",
      name: a.slug === "bandung" ? "Kota Bandung, Jawa Barat" : `${a.displayName}, ${a.region}`,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: siteConfig.rating.ratingValue,
      reviewCount: siteConfig.rating.reviewCount,
      bestRating: siteConfig.rating.bestRating,
      worstRating: "1",
    },
    review: reviewsToUse.map((r) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: r.name,
      },
      datePublished: r.datePublished,
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.ratingValue,
        bestRating: "5",
        worstRating: "1",
      },
      reviewBody: r.reviewBody,
    })),
  };
}

export function generateProductServiceSchema(data: {
  name: string;
  description: string;
  url: string;
  image?: string;
  price?: string;
  category?: string;
  ratingValue?: string;
  reviewCount?: string;
  sku?: string;
  reviews?: ReviewData[];
}) {
  const imageUrl = data.image
    ? data.image.startsWith("http")
      ? data.image
      : `${siteConfig.domain}${data.image}`
    : `${siteConfig.domain}/images/layanan-deteksi-bocor.webp`;

  const reviewsToUse = data.reviews && data.reviews.length > 0 ? data.reviews : defaultReviews;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${data.url}/#product-service`,
    name: data.name,
    image: imageUrl,
    description: data.description,
    sku: data.sku || `KP-${Math.abs(data.name.split("").reduce((a, b) => ((a << 5) - a + b.charCodeAt(0)) | 0, 0))}`,
    category: data.category || "Jasa Pipa Air Bandung",
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    offers: {
      "@type": "Offer",
      url: data.url,
      priceCurrency: "IDR",
      price: data.price || "150000",
      priceValidUntil: "2026-12-31",
      validFrom: "2026-01-01T00:00:00+07:00",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.domain,
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "ID",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 30,
        returnMethod: "https://schema.org/ReturnInStore",
        returnFees: "https://schema.org/FreeReturn",
      },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: "0",
          currency: "IDR",
        },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "ID",
          addressRegion: "Jawa Barat",
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 0,
            maxValue: 0,
            unitCode: "DAY",
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 0,
            maxValue: 1,
            unitCode: "DAY",
          },
        },
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: data.ratingValue || siteConfig.rating.ratingValue,
      reviewCount: data.reviewCount || siteConfig.rating.reviewCount,
      bestRating: siteConfig.rating.bestRating,
      worstRating: "1",
    },
    review: reviewsToUse.map((r) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: r.name,
      },
      datePublished: r.datePublished,
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.ratingValue,
        bestRating: "5",
        worstRating: "1",
      },
      reviewBody: r.reviewBody,
    })),
  };
}

export function generateAreaPageGraphSchema(
  area: {
    displayName: string;
    slug: string;
    region: string;
    description: string;
    subAreas?: string[];
  },
  faqs: { question: string; answer: string }[]
) {
  const pageUrl = `${siteConfig.domain}/kota/${area.slug}`;
  const locationLabel =
    area.slug === "bandung" ? area.displayName : `${area.displayName}, ${area.region}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}/#service`,
        name: `Jasa Saluran Mampet & Deteksi Pipa Bocor di ${area.displayName}`,
        serviceType: "Jasa Saluran Mampet, Deteksi Pipa Bocor & Cuci Detox Pipa",
        image: `${siteConfig.domain}/images/layanan-saluran-mampet.webp`,
        description: area.description,
        provider: {
          "@id": `${siteConfig.domain}/#organization`,
        },
        areaServed: [
          {
            "@type": "AdministrativeArea",
            name: locationLabel,
            containedInPlace: {
              "@type": "AdministrativeArea",
              name: area.region,
            },
          },
          ...(area.subAreas || []).map((sub) => ({
            "@type": "Place",
            name: sub,
          })),
        ],
        offers: {
          "@type": "AggregateOffer",
          url: pageUrl,
          priceCurrency: "IDR",
          lowPrice: "150000",
          highPrice: "850000",
          offerCount: "3",
          availability: "https://schema.org/InStock",
        },
      },
      generateBreadcrumbSchema([
        { name: "Beranda", url: "/" },
        { name: "Area Layanan", url: "/#area" },
        { name: area.displayName, url: `/kota/${area.slug}` },
      ]),
      generateFAQSchema(faqs),
    ],
  };
}
