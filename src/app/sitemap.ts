import type { MetadataRoute } from "next";
import { allProductsCatalog } from "@/data/productsData";
import { blogArticles } from "@/data/blogData";
import { clientVideoTestimonials } from "@/data/testimonialsData";
import {
  SITE_URL,
  OG_IMAGES,
  escapeXmlText,
  isoDurationToSeconds,
  parseDisplayDate,
} from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const homeImages = [
    `${SITE_URL}${OG_IMAGES.home.url}`,
    `${SITE_URL}${OG_IMAGES.studio.url}`,
    `${SITE_URL}${OG_IMAGES.gallery.url}`,
  ];

  const homeVideos: NonNullable<MetadataRoute.Sitemap[number]["videos"]> =
    clientVideoTestimonials.map((t) => ({
      title: escapeXmlText(`${t.clientName} — ${t.headline}`),
      thumbnail_loc: `${SITE_URL}${t.posterSrc}`,
      description: escapeXmlText(t.seoDescription),
      content_loc: `${SITE_URL}${t.videoSrc}`,
      duration: isoDurationToSeconds(t.isoDuration),
      publication_date: t.uploadDate,
      family_friendly: "yes",
      tag: escapeXmlText(t.solutionCategory),
    }));

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      images: homeImages,
      videos: homeVideos,
    },
    {
      url: `${SITE_URL}/products`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
      images: [`${SITE_URL}${OG_IMAGES.home.url}`],
    },
    {
      url: `${SITE_URL}/gallery`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
      images: [`${SITE_URL}${OG_IMAGES.gallery.url}`],
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}${OG_IMAGES.studio.url}`],
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}${OG_IMAGES.studio.url}`],
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
      images: [`${SITE_URL}${OG_IMAGES.blog.url}`],
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = allProductsCatalog.map(
    (product) => ({
      url: `${SITE_URL}/products/${product.id}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        product.image.startsWith("http")
          ? product.image
          : `${SITE_URL}${product.image}`,
      ],
    })
  );

  const blogRoutes: MetadataRoute.Sitemap = blogArticles.map((article) => ({
    url: `${SITE_URL}/blog/${article.slug}`,
    lastModified: parseDisplayDate(article.publishedAt) ?? now,
    changeFrequency: "monthly",
    priority: 0.8,
    images: [
      article.image.startsWith("http")
        ? article.image
        : `${SITE_URL}${article.image}`,
    ],
  }));

  return [...staticRoutes, ...productRoutes, ...blogRoutes];
}
