import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  sector?: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  minutes: number;
  html: string;
  alt?: Record<string, string>;
};

const root = path.join(process.cwd(), "content", "blog");

export function listPosts(locale: string): Post[] {
  const dir = path.join(root, locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => readPost(locale, f.replace(/\.md$/, "")))
    .filter((p): p is Post => p !== null)
    .sort((a, b) => (a.date === b.date ? a.slug.localeCompare(b.slug) : a.date < b.date ? 1 : -1));
}

export function readPost(locale: string, slug: string): Post | null {
  const file = path.join(root, locale, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  if (data.draft === true) return null;
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const image = typeof data.image === "string" && data.image.trim() ? data.image.trim() : undefined;
  const imageAlt = typeof data.imageAlt === "string" && data.imageAlt.trim() ? data.imageAlt.trim() : undefined;
  const keywords = Array.isArray(data.keywords)
    ? data.keywords.map((k) => String(k).trim()).filter(Boolean)
    : typeof data.keywords === "string"
      ? data.keywords.split(",").map((k) => k.trim()).filter(Boolean)
      : undefined;
  return {
    slug,
    title: String(data.title),
    description: data.description ? String(data.description) : "",
    date: String(data.date),
    author: data.author ? String(data.author) : "Carlos Fernando Lopes de Oliveira",
    sector: data.sector ? String(data.sector) : undefined,
    image,
    imageAlt,
    keywords,
    minutes: Math.max(1, Math.round(words / 200)),
    html: marked.parse(content) as string,
    alt: data.alt,
  };
}

export function allPostParams() {
  return ["pt", "en", "es"].flatMap((locale) => listPosts(locale).map((p) => ({ locale, slug: p.slug })));
}
