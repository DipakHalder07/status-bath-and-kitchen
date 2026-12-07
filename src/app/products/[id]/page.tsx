import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allProductsCatalog, getProductById } from "@/data/productsData";
import ProductDetailClient from "./ProductDetailClient";
import {
  SITE_URL,
  BRAND_NAME,
  LOCAL_GEO_META,
  buildBreadcrumbJsonLd,
  sanitizeJsonLd,
} from "@/lib/seo";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return allProductsCatalog.map((p) => ({
    id: p.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: "Product Not Found | Status Bath and Kitchen",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = product.name;
  const description =
    product.description ||
    `Explore ${product.name} at Status Bath and Kitchen on Sevoke Road, Siliguri. Custom modular craftsmanship with expert showroom consultation and certified installation across Siliguri, North Bengal & Sikkim.`;
  const canonicalUrl = `${SITE_URL}/products/${product.id}`;
  const imageUrl = product.image.startsWith("http")
    ? product.image
    : `${SITE_URL}${product.image}`;

  return {
    title,
    description,
    keywords: [
      product.name,
      product.category,
      ...(product.finish ? [product.finish] : []),
      `${product.category} Siliguri`,
      `${product.category} Sikkim`,
      BRAND_NAME,
      "North Bengal",
      "Sikkim",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: BRAND_NAME,
      title: `${product.name} | ${BRAND_NAME}`,
      description,
      images: [
        {
          url: imageUrl,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | ${BRAND_NAME}`,
      description,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
    other: LOCAL_GEO_META,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const imageUrl = product.image.startsWith("http")
    ? product.image
    : `${SITE_URL}${product.image}`;
  const productUrl = `${SITE_URL}/products/${product.id}`;

  const jsonLdProduct = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: product.name,
    image: imageUrl,
    description: product.description,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: BRAND_NAME,
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "INR",
      availability: "https://schema.org/InStoreOnly",
      seller: {
        "@type": "HomeGoodsStore",
        "@id": `${SITE_URL}/#store`,
        name: BRAND_NAME,
      },
    },
  };

  const jsonLdBreadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", item: SITE_URL },
    { name: "Products", item: `${SITE_URL}/products` },
    {
      name: product.category,
      item: `${SITE_URL}/products?category=${encodeURIComponent(product.category)}`,
    },
    { name: product.name, item: productUrl },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(jsonLdProduct) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(jsonLdBreadcrumb) }}
      />
      <ProductDetailClient product={product} />
    </>
  );
}
