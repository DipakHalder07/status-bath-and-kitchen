import { allProductsCatalog } from "@/data/productsData";
import { blogArticles } from "@/data/blogData";
import { solutionSections } from "@/data/solutionsData";

export type SearchResultType = "product" | "solution" | "article" | "page";

export interface SearchResult {
  id: string;
  type: SearchResultType;
  title: string;
  subtitle: string;
  href: string;
  image?: string;
  score: number;
}

interface IndexedField {
  text: string;
  weight: number;
}

interface IndexEntry {
  id: string;
  type: SearchResultType;
  title: string;
  subtitle: string;
  href: string;
  image?: string;
  fields: IndexedField[];
}

export const SEARCH_TYPE_LABELS: Record<SearchResultType, string> = {
  product: "Products",
  solution: "Solutions",
  article: "Guides & Articles",
  page: "Pages",
};

export const POPULAR_SEARCHES = [
  "modular kitchens",
  "waw system aluminium windows",
  "ambiiance upvc windows",
  "wardrobes",
  "glass railings",
  "appliances",
  "insect blinds",
  "chimneys",
];

// Words people type that should also match how the catalog names things.
const SYNONYMS: Record<string, string[]> = {
  aluminum: ["aluminium"],
  alu: ["aluminium"],
  upvc: ["ambiiance", "upvc"],
  pvc: ["upvc"],
  ambiance: ["ambiiance"],
  cupboard: ["wardrobe"],
  almirah: ["wardrobe"],
  closet: ["wardrobe"],
  railing: ["railing", "balustrade"],
  mosquito: ["insect"],
  net: ["mesh"],
  chimney: ["chimney", "hood"],
  stove: ["hob"],
  cooktop: ["hob"],
  bath: ["bathroom", "bath"],
  washroom: ["bathroom"],
  toilet: ["bathroom", "wc"],
  window: ["window"],
  door: ["door"],
  kitchen: ["kitchen"],
};

const STATIC_PAGES: IndexEntry[] = [
  {
    id: "page-home",
    type: "page",
    title: "Home",
    subtitle: "Status Bath and Kitchen — Siliguri",
    href: "/",
    fields: [{ text: "home homepage start status bath kitchen", weight: 2 }],
  },
  {
    id: "page-products",
    type: "page",
    title: "All Products & Solutions",
    subtitle: "Browse kitchens, wardrobes, doors, windows and more",
    href: "/products",
    fields: [{ text: "all products solutions catalog catalogue shop browse range collection siliguri north bengal sikkim", weight: 2 }],
  },
  {
    id: "page-gallery",
    type: "page",
    title: "Project Gallery",
    subtitle: "Recent installations across Siliguri, North Bengal & Sikkim",
    href: "/gallery",
    fields: [{ text: "gallery projects photos pictures images installations portfolio work inspiration siliguri north bengal sikkim", weight: 2 }],
  },
  {
    id: "page-blog",
    type: "page",
    title: "Design Ideas & Guides",
    subtitle: "Kitchen layouts, bathroom tips, materials and care",
    href: "/blog",
    fields: [{ text: "blog articles guides ideas tips design inspiration", weight: 2 }],
  },
  {
    id: "page-about",
    type: "page",
    title: "About Us",
    subtitle: "Our story, studio and team",
    href: "/about",
    fields: [{ text: "about us story company team who we are brand history siliguri north bengal sikkim", weight: 2 }],
  },
  {
    id: "page-contact",
    type: "page",
    title: "Contact & Studio Visit",
    subtitle: "Address, phone, directions and opening hours",
    href: "/contact",
    fields: [
      {
        text: "contact phone call whatsapp email address location map directions studio showroom store visit hours timing siliguri north bengal sikkim gangtok",
        weight: 2,
      },
    ],
  },
];

function buildIndex(): IndexEntry[] {
  const products: IndexEntry[] = allProductsCatalog.map((p) => ({
    id: `product-${p.id}`,
    type: "product",
    title: p.name,
    subtitle: [p.category, p.subCategory].filter(Boolean).join(" · "),
    href: `/products/${p.id}`,
    image: p.image,
    fields: [
      { text: p.name, weight: 10 },
      { text: `${p.category} ${p.subCategory ?? ""}`, weight: 6 },
      { text: `${p.badge ?? ""} ${p.tag ?? ""} ${p.material ?? ""} ${p.finish ?? ""} ${p.color ?? ""}`, weight: 3 },
      { text: `${p.description ?? ""} ${(p.features ?? []).join(" ")}`, weight: 1 },
      { text: Object.values(p.specifications ?? {}).join(" "), weight: 1 },
    ],
  }));

  const solutions: IndexEntry[] = solutionSections.flatMap((sec) => [
    {
      id: `solution-${sec.tab}`,
      type: "solution" as const,
      title: sec.title,
      subtitle: sec.subtitle,
      href: `/products?category=${encodeURIComponent(sec.tab)}`,
      image: sec.cards[0]?.image,
      fields: [
        { text: sec.title, weight: 10 },
        { text: sec.subtitle, weight: 3 },
        { text: sec.cards.map((c) => c.title).join(" "), weight: 2 },
      ],
    },
    ...sec.cards.map((c) => ({
      id: `solution-${c.id}`,
      type: "solution" as const,
      title: `${c.title} — ${sec.title}`,
      subtitle: c.description ?? sec.subtitle,
      href: `/products?category=${encodeURIComponent(sec.tab)}`,
      image: c.image,
      fields: [
        { text: c.title, weight: 8 },
        { text: sec.title, weight: 5 },
        { text: c.description ?? "", weight: 2 },
      ],
    })),
  ]);

  const articles: IndexEntry[] = blogArticles.map((a) => ({
    id: `article-${a.slug}`,
    type: "article",
    title: a.title,
    subtitle: `${a.category} · ${a.readTime}`,
    href: `/blog/${a.slug}`,
    image: a.image,
    fields: [
      { text: a.title, weight: 8 },
      { text: `${a.category} ${a.tags.join(" ")}`, weight: 5 },
      { text: a.excerpt, weight: 3 },
      { text: `${a.keyTakeaways.join(" ")} ${a.sections.map((s) => s.heading).join(" ")}`, weight: 1 },
    ],
  }));

  return [...products, ...solutions, ...articles, ...STATIC_PAGES];
}

let cachedIndex: IndexEntry[] | null = null;
function getIndex(): IndexEntry[] {
  if (!cachedIndex) {
    cachedIndex = buildIndex().map((entry) => ({
      ...entry,
      fields: entry.fields.map((f) => ({ ...f, text: normalize(f.text) })),
    }));
  }
  return cachedIndex;
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Very light stemming so "kitchens" matches "kitchen", "railings" matches "railing", etc.
function stem(word: string): string {
  if (word.length > 4 && word.endsWith("ies")) return word.slice(0, -3) + "y";
  if (word.length > 4 && word.endsWith("es") && /(ch|sh|x|ss)es$/.test(word)) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

const STOP_WORDS = new Set(["a", "an", "the", "and", "or", "for", "of", "in", "with", "to", "my", "me", "i", "show", "find"]);

function termVariants(term: string): string[] {
  const base = stem(term);
  const variants = new Set([term, base]);
  for (const syn of SYNONYMS[base] ?? SYNONYMS[term] ?? []) variants.add(syn);
  return [...variants];
}

function scoreEntry(entry: IndexEntry, terms: string[][], phrase: string): number {
  let total = 0;
  for (const variants of terms) {
    let best = 0;
    for (const field of entry.fields) {
      for (const v of variants) {
        const idx = field.text.indexOf(v);
        if (idx === -1) continue;
        const atWordStart = idx === 0 || field.text[idx - 1] === " ";
        const score = field.weight * (atWordStart ? 1 : 0.4);
        if (score > best) best = score;
      }
    }
    // Every term must match somewhere (AND search)
    if (best === 0) return 0;
    total += best;
  }
  // Bonus when the whole phrase appears as-is in the title
  const title = entry.fields[0]?.text ?? "";
  if (phrase && title.includes(phrase)) total += 8;
  if (phrase && title.startsWith(phrase)) total += 4;
  return total;
}

export function searchSite(query: string, limit = 60): SearchResult[] {
  const phrase = normalize(query);
  if (!phrase) return [];

  const words = phrase.split(" ").filter((w) => w && !STOP_WORDS.has(w));
  const terms = (words.length ? words : phrase.split(" ")).map(termVariants);

  const results: SearchResult[] = [];
  for (const entry of getIndex()) {
    const score = scoreEntry(entry, terms, phrase);
    if (score > 0) {
      results.push({
        id: entry.id,
        type: entry.type,
        title: entry.title,
        subtitle: entry.subtitle,
        href: entry.href,
        image: entry.image,
        score,
      });
    }
  }

  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}

export function groupResults(results: SearchResult[]): { type: SearchResultType; items: SearchResult[] }[] {
  const order: SearchResultType[] = ["product", "solution", "article", "page"];
  return order
    .map((type) => ({ type, items: results.filter((r) => r.type === type) }))
    .filter((g) => g.items.length > 0);
}
