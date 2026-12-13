import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { blogPosts } from "@/lib/blog-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.domain;
  const siteUpdatedAt = new Date("2026-12-13T00:00:00+07:00");

  // 1. Static & Core Service Silo Routes
  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/layanan/saluran-mampet-bandung", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/layanan/deteksi-pipa-bocor-bandung", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/layanan", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/tentang", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/kontak", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" as const },
  ].map((item) => ({
    url: `${baseUrl}${item.path}`,
    lastModified: siteUpdatedAt,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  // 2. Programmatic Area Local SEO Routes (/kota/[area])
  const areaRoutes = siteConfig.areas.map((area) => ({
    url: `${baseUrl}/kota/${area.slug}`,
    lastModified: siteUpdatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // 3. Blog Article Detail Routes (/blog/[slug])
  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedDate || post.date),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...areaRoutes, ...blogRoutes];
}
