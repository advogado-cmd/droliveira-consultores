import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getExtra } from "@/content/extra";
import { buildAlternates } from "@/lib/seo";
import { Section, Eyebrow, H1, ButtonLink } from "@/components/ui";
import FatorR from "@/components/FatorR";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const e = getExtra(locale);
  return { title: { absolute: e.accountants.metaTitle }, description: e.accountants.metaDescription, alternates: buildAlternates(locale as Locale, { pathname: "/para-contadores" }) };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; setRequestLocale(locale);
  const e = getExtra(locale);
  return (
    <>
      <Section tone="navy">
        <Eyebrow light>{e.accountants.title}</Eyebrow>
        <H1 light>{e.accountants.title}</H1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-canvas/90">{e.accountants.intro}</p>
        <div className="mt-8"><ButtonLink href="/contato">{e.accountants.simulator.cta}</ButtonLink></div>
      </Section>
      <Section tone="paper">
        <div className="grid gap-5 md:grid-cols-3">
          {e.accountants.blocks.map((b) => (
            <div key={b.title} className="rounded-card border border-brand/10 bg-white p-6">
              <h2 className="font-display text-xl text-brand">{b.title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed">{b.text}</p>
              <ul className="mt-3 space-y-1 text-sm text-muted">{b.items.map((i) => <li key={i}>· {i}</li>)}</ul>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="cream">
        <div className="max-w-3xl"><FatorR t={e.accountants.simulator} /></div>
        <div className="mt-8"><ButtonLink href="/contato">{e.accountants.simulator.cta}</ButtonLink></div>
      </Section>
    </>
  );
}
