import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { getContent } from "@/lib/content";
import { buildAlternates } from "@/lib/seo";
import { Section, Eyebrow, H1, H2, ButtonLink, Faq, JsonLd } from "@/components/ui";
import { BRAND } from "@/lib/site";
import { IconBadge, serviceIcons, peopleIcons } from "@/components/icons";
import ImageFrame from "@/components/ImageFrame";
import { PHOTOS } from "@/lib/photos";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const c = getContent(locale);
  return { title: { absolute: c.services.metaTitle }, description: c.services.metaDescription, alternates: buildAlternates(locale as Locale, { pathname: "/servicos" }) };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; setRequestLocale(locale);
  const c = getContent(locale); const t = await getTranslations("common");
  const ld = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: c.services.items.map((s, i) => ({ "@type": "Service", position: i + 1, name: s.name, provider: { "@type": "Organization", name: BRAND }, description: s.deliverable })) };
  return (
    <>
      <Section tone="paper">
        <Eyebrow>{t("products")}</Eyebrow>
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div><H1>{c.services.title}</H1><p className="mt-4 max-w-prose text-lg text-muted">{c.services.intro}</p></div>
          <ImageFrame brief={c.images.services} src={PHOTOS.services} alt="" ratio="4/3" />
        </div>
      </Section>
      <Section tone="cream" className="pt-0 md:pt-0">
        <ol className="grid gap-5 md:grid-cols-2">
          {c.services.items.map((s, i) => (
            <li key={s.slug} id={s.slug} className="flex h-full flex-col rounded-card border border-brand/10 bg-white p-6">
              <div className="flex items-center justify-between">
                <IconBadge name={serviceIcons[i % serviceIcons.length]} />
                <span className="font-display text-2xl text-copper-600">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h2 className="mt-4 font-display text-xl text-brand">{s.name}</h2>
              <p className="mt-2 italic text-[15px] text-ink">“{s.question}”</p>
              <dl className="mt-4 grid gap-3 text-[15px]">
                <div><dt className="text-xs font-medium uppercase tracking-wider text-muted">{t("deliverable")}</dt><dd className="mt-1">{s.deliverable}</dd></div>
                <div><dt className="text-xs font-medium uppercase tracking-wider text-muted">{t("timeline")}</dt><dd className="mt-1 font-mono font-medium text-brand">{s.timeline}</dd></div>
                <div><dt className="text-xs font-medium uppercase tracking-wider text-muted">{t("price")}</dt><dd className="mt-1 text-[15px]">{s.price}</dd></div>
              </dl>
              <div className="mt-5 pt-1">
                <Link href={{ pathname: "/servicos/[slug]", params: { slug: s.slug } }} className="text-sm font-medium text-brand underline decoration-copper decoration-2 underline-offset-4 hover:text-copper-600">{t("readMore")} →</Link>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-8"><ButtonLink href="/contato">{c.home.ctaPrimary}</ButtonLink></div>
      </Section>
      <Section tone="paper" className="scroll-mt-20">
        <div id="pessoas" />
        <Eyebrow>{c.people.eyebrow}</Eyebrow>
        <H2>{c.people.title}</H2>
        <p className="mt-3 max-w-prose text-muted">{c.people.intro}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {c.people.items.map((i, k) => (
            <div key={i.title} className="rounded-card border-t-4 border-brand-600 bg-white p-6">
              <div className="mb-4"><IconBadge name={peopleIcons[k % peopleIcons.length]} tone="oliva" /></div>
              <h3 className="font-display text-xl text-brand">{i.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{i.text}</p>
              <ul className="mt-3 space-y-1 text-sm text-muted">{i.bullets.map((b) => <li key={b}>· {b}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-prose text-xs text-muted">{c.people.note}</p>
        <div className="mt-8 max-w-2xl"><ImageFrame brief={c.images.people} src={PHOTOS.people} alt="" ratio="21/9" /></div>
      </Section>
      <Section tone="cream"><Faq items={c.faq} title={t("faq")} /></Section>
      <JsonLd data={ld} />
    </>
  );
}
