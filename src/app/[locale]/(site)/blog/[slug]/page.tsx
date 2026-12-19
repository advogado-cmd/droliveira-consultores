import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link, getPathname } from "@/i18n/navigation";
import { locales, type Locale } from "@/i18n/routing";
import { readPost, allPostParams } from "@/lib/blog";
import { JsonLd } from "@/components/ui";
import { BRAND, SITE_URL } from "@/lib/site";
import ImageFrame from "@/components/ImageFrame";
import { PHOTOS } from "@/lib/photos";
import { getContent } from "@/lib/content";

export function generateStaticParams() { return allPostParams(); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params; const p = readPost(locale, slug); if (!p) return {};
  const cover = p.image ?? PHOTOS.blog;
  const coverUrl = cover.startsWith("http") ? cover : `${SITE_URL}${cover}`;
  const coverAlt = p.imageAlt ?? p.title;
  const canonical = `${SITE_URL}${getPathname({ locale: locale as Locale, href: { pathname: "/blog/[slug]", params: { slug } } })}`;
  const languages: Record<string, string> = {};
  for (const l of locales) {
    const targetSlug = l === locale ? slug : p.alt?.[l];
    if (targetSlug) {
      languages[l === "pt" ? "pt-BR" : l] = `${SITE_URL}${getPathname({ locale: l, href: { pathname: "/blog/[slug]", params: { slug: targetSlug } } })}`;
    }
  }
  if (languages["pt-BR"]) languages["x-default"] = languages["pt-BR"];
  return {
    title: p.title,
    description: p.description,
    keywords: p.keywords,
    alternates: { canonical, languages },
    openGraph: {
      type: "article",
      publishedTime: p.date,
      title: p.title,
      description: p.description,
      images: [{ url: coverUrl, width: 1200, height: 630, alt: coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: p.title,
      description: p.description,
      images: [coverUrl],
    },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params; setRequestLocale(locale);
  const p = readPost(locale, slug); if (!p) notFound();
  const t = await getTranslations("blog"); const c = getContent(locale);
  const cover = p.image ?? PHOTOS.blog;
  const coverUrl = cover.startsWith("http") ? cover : `${SITE_URL}${cover}`;
  const coverAlt = p.imageAlt ?? p.title;
  return (
    <article className="container py-14">
      <Link href="/blog" className="text-sm text-copper-600">← {t("back")}</Link>
      <p className="mt-6 text-xs uppercase tracking-wider text-brand-900">{p.sector} · {new Date(p.date).toLocaleDateString(locale === "pt" ? "pt-BR" : locale)} · {p.minutes} {t("minutes")}</p>
      <h1 className="mt-2 max-w-3xl font-display text-4xl leading-tight text-brand" style={{ textWrap: "balance" }}>{p.title}</h1>
      <p className="mt-3 max-w-prose text-lg text-muted">{p.description}</p>
      <p className="mt-2 text-sm text-muted">{t("by")} {p.author}</p>
      <div className="mt-8 max-w-3xl"><ImageFrame brief={c.images.blog} src={cover} alt={coverAlt} ratio="21/9" /></div>
      <div
        className="prose-dro mt-8 max-w-prose text-[17px] leading-relaxed [&_h2]:mt-9 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-brand [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-graphite [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_strong]:font-semibold [&_strong]:text-ink [&_blockquote]:mt-6 [&_blockquote]:border-l-4 [&_blockquote]:border-copper [&_blockquote]:bg-white [&_blockquote]:px-5 [&_blockquote]:py-3 [&_blockquote]:text-muted [&_hr]:my-8 [&_hr]:border-line [&_table]:mt-6 [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm [&_th]:border [&_th]:border-line [&_th]:bg-brand-100 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold [&_th]:text-brand [&_td]:border [&_td]:border-line [&_td]:px-3 [&_td]:py-2 [&_em]:text-muted [&_a]:text-copper-600 [&_a]:underline [&_a]:underline-offset-2"
        dangerouslySetInnerHTML={{ __html: p.html }}
      />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.description, image: coverUrl, datePublished: p.date, author: { "@type": "Person", name: p.author }, publisher: { "@type": "Organization", name: BRAND, url: SITE_URL } }} />
    </article>
  );
}
