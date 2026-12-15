import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getExtra } from "@/content/extra";
import { buildAlternates } from "@/lib/seo";
import { Section, Eyebrow, H1, ButtonLink } from "@/components/ui";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const e = getExtra(locale);
  return { title: { absolute: e.partners.metaTitle }, description: e.partners.metaDescription, alternates: buildAlternates(locale as Locale, { pathname: "/parceiros" }) };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; setRequestLocale(locale);
  const e = getExtra(locale);
  return (
    <>
      <Section tone="paper">
        <Eyebrow>{e.partners.title}</Eyebrow>
        <H1>{e.partners.title}</H1>
        <p className="mt-4 max-w-3xl text-lg text-muted">{e.partners.intro}</p>
      </Section>
      <Section tone="navy" className="pt-0 md:pt-0">
        <div className="rounded-card border border-copper/40 bg-brand-900/40 p-7 md:p-9">
          <p className="font-mono text-xs uppercase tracking-widest text-copper">{e.partners.engine.eyebrow}</p>
          <h2 className="mt-3 max-w-3xl font-display text-2xl leading-tight text-canvas md:text-3xl">{e.partners.engine.title}</h2>
          {e.partners.engine.body.map((b) => (
            <p key={b} className="mt-4 max-w-3xl text-[15px] leading-relaxed text-canvas/85">{b}</p>
          ))}
          <a href={e.partners.engine.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-sm font-medium text-canvas underline decoration-copper decoration-2 underline-offset-4 hover:text-copper">{e.partners.engine.cta} →</a>
        </div>
      </Section>
      <Section tone="cream" className="pt-0 md:pt-0">
        <ul className="grid gap-5 md:grid-cols-3">
          {e.partners.items.map((p) => (
            <li key={p.name} className="flex h-full flex-col rounded-card border border-brand/10 bg-white p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-brand-600">{p.role}</p>
              <h2 className="mt-2 font-display text-2xl text-brand">{p.name}</h2>
              <p className="mt-3 text-[15px] leading-relaxed">{p.text}</p>
              <p className="mt-4 text-sm text-muted">{p.front}</p>
              {p.disclosure && <p className="mt-4 rounded border border-copper/40 bg-copper-100 p-3 text-xs leading-relaxed text-ink">{p.disclosure}</p>}
              <div className="mt-auto pt-5">
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-brand underline decoration-copper decoration-2 underline-offset-4 hover:text-copper-600">{p.url.replace("https://", "")} →</a>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-prose text-sm text-muted">{e.partners.note}</p>
        <div className="mt-8"><ButtonLink href="/escopo-e-independencia" variant="secondary">{e.scope.title}</ButtonLink></div>
      </Section>
    </>
  );
}
