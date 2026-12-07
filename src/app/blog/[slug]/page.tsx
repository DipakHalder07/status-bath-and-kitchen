import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogArticles, getBlogArticleBySlug, getRelatedArticles } from "@/data/blogData";
import BlogDetailClient from "./BlogDetailClient";
import {
  SITE_URL,
  BRAND_NAME,
  BRAND_LOGO_URL,
  BRAND_LOGO_WIDTH,
  BRAND_LOGO_HEIGHT,
  LOCAL_GEO_META,
  buildBreadcrumbJsonLd,
  sanitizeJsonLd,
  toIsoDate,
} from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found | Status Bath and Kitchen",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = article.title;
  const canonicalUrl = `${SITE_URL}/blog/${article.slug}`;
  const imageUrl = article.image.startsWith("http")
    ? article.image
    : `${SITE_URL}${article.image}`;
  const publishedIso = toIsoDate(article.publishedAt) ?? article.publishedAt;

  return {
    title,
    description: article.excerpt,
    keywords: [...article.tags, BRAND_NAME, "Siliguri", "North Bengal", "Sikkim"],
    authors: [{ name: article.author.name }],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | ${BRAND_NAME}`,
      description: article.excerpt,
      url: canonicalUrl,
      siteName: BRAND_NAME,
      locale: "en_IN",
      type: "article",
      publishedTime: publishedIso,
      authors: [article.author.name],
      tags: article.tags,
      images: [
        {
          url: imageUrl,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: article.excerpt,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
    other: LOCAL_GEO_META,
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles(article.slug, 3);
  const articleUrl = `${SITE_URL}/blog/${article.slug}`;
  const imageUrl = article.image.startsWith("http")
    ? article.image
    : `${SITE_URL}${article.image}`;
  const publishedIso = toIsoDate(article.publishedAt) ?? article.publishedAt;

  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    headline: article.title,
    description: article.excerpt,
    image: imageUrl,
    datePublished: publishedIso,
    dateModified: publishedIso,
    inLanguage: "en-IN",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    author: {
      "@type": "Person",
      name: article.author.name,
      jobTitle: article.author.role,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#store`,
      name: BRAND_NAME,
      logo: {
        "@type": "ImageObject",
        url: BRAND_LOGO_URL,
        width: BRAND_LOGO_WIDTH,
        height: BRAND_LOGO_HEIGHT,
      },
    },
    keywords: article.tags.join(", "),
  };

  const jsonLdBreadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", item: SITE_URL },
    { name: "Design Ideas & Blog", item: `${SITE_URL}/blog` },
    { name: article.title, item: articleUrl },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(jsonLdArticle) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(jsonLdBreadcrumb) }}
      />
      <BlogDetailClient article={article} relatedArticles={relatedArticles} />
    </>
  );
}
