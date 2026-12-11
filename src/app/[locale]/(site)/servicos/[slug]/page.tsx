import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { getContent, getService, allServiceParams, serviceSlugFor } from "@/lib/content";
import { buildAlternates } from "@/lib/seo";
import { Section, Eyebrow, H1, H2, ButtonLink, Faq, JsonLd } from "@/components/ui";
import { BRAND } from "@/lib/site";
import { Icons, IconBadge, serviceIcons } from "@/components/icons";

export function generateStaticParams() {
  return allServiceParams();
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const s = getService(locale, slug);
  if (!s) return {};
  return {
    title: { absolute: s.metaTitle },
    description: s.metaDescription,
    alternates: buildAlternates(locale as Locale, (l) => ({ pathname: "/servicos/[slug]", params: { slug: serviceSlugFor(s.key, l) } })),
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const s = getService(locale, slug);
  if (!s) notFound();
  const c = getContent(locale);
  const t = await getTranslations("common");
  const i = c.services.items.findIndex((x) => x.key === s.key);
  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.metaDescription,
    provider: { "@type": "Organization", name: BRAND },
    areaServed: "BR",
  };

  return (
    <>
      <Section tone="navy">
        <Eyebrow light>{t("products")}</Eyebrow>
        <div className="grid gap-8 md:grid-cols-[1.5fr_1fr] md:items-start">
          <div>
            <H1 light>{s.name}</H1>
            <p className="mt-5 max-w-2xl text-lg italic text-cream/85">“{s.question}”</p>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-cream/90">{s.detail}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contato">{c.home.ctaPrimary}</ButtonLink>
              <ButtonLink href="/metodo" variant="light">{c.home.ctaSecondary}</ButtonLink>
            </div>
          </div>
          <dl className="grid gap-4 rounded-card border border-cream/20 bg-navy-500/40 p-6 text-cream">
            <div><dt className="text-xs font-medium uppercase tracking-wider text-gold">{t("deliverable")}</dt><dd className="mt-1 text-[15px]">{s.deliverable}</dd></div>
            <div><dt className="text-xs font-medium uppercase tracking-wider text-gold">{t("timeline")}</dt><dd className="mt-1 text-[15px] font-medium">{s.timeline}</dd></div>
          </dl>
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <div className="mb-4"><IconBadge name={serviceIcons[Math.max(0, i) % serviceIcons.length]} /></div>
            <H2>{t("whatWeMeasure")}</H2>
            <ul className="mt-5 grid gap-2">
              {s.measures.map((m) => (
                <li key={m} className="flex gap-3 rounded-card border border-navy/10 bg-white p-3 text-[15px]"><Icons.check className="mt-0.5 h-5 w-5 shrink-0 text-oliva" />{m}</li>
              ))}
            </ul>
          </div>
          <div>
            <H2>{t("inputs")}</H2>
            <ul className="mt-5 grid gap-2">
              {s.inputs.map((m) => (
                <li key={m} className="flex gap-3 rounded-card border border-navy/10 bg-white p-3 text-[15px]"><Icons.check className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />{m}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-slate">{c.services.inputsNote}</p>
          </div>
        </div>
      </Section>

      <Section tone="cream">
        <Eyebrow>{t("howItWorks")}</Eyebrow>
        <div className="grid gap-5 md:grid-cols-3">
          {c.home.moves.map((m) => (
            <div key={m.n} className="rounded-card border-l-4 border-oliva bg-white p-6">
              <p className="font-serif text-3xl text-gold-600">{m.n}</p>
              <h3 className="mt-1 font-serif text-xl text-navy">{m.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{m.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/contato">{c.home.ctaPrimary}</ButtonLink>
          <ButtonLink href="/servicos" variant="secondary">{t("allProducts")}</ButtonLink>
        </div>
      </Section>

      <Section tone="paper">
        <Eyebrow>{t("products")}</Eyebrow>
        <ul className="grid gap-4 md:grid-cols-3">
          {c.services.items.filter((x) => x.key !== s.key).slice(0, 6).map((x) => (
            <li key={x.key}>
              <Link href={{ pathname: "/servicos/[slug]", params: { slug: x.slug } }} className="block h-full rounded-card border border-navy/10 bg-white p-5 hover:border-gold">
                <h3 className="font-serif text-lg text-navy">{x.name}</h3>
                <p className="mt-2 text-sm text-slate">{x.deliverable}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="cream"><Faq items={c.faq} title={t("faq")} /></Section>
      <JsonLd data={ld} />
    </>
  );
}
