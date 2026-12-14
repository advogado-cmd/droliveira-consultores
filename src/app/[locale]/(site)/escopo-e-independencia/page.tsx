import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getExtra } from "@/content/extra";
import { buildAlternates } from "@/lib/seo";
import { Section, Eyebrow, H1, H2, ButtonLink } from "@/components/ui";
import { Icons } from "@/components/icons";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const e = getExtra(locale);
  return { title: { absolute: e.scope.metaTitle }, description: e.scope.metaDescription, alternates: buildAlternates(locale as Locale, { pathname: "/escopo-e-independencia" }) };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; setRequestLocale(locale);
  const e = getExtra(locale);
  return (
    <>
      <Section tone="navy">
        <Eyebrow light>{e.scope.title}</Eyebrow>
        <H1 light>{e.scope.title}</H1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-canvas/90">{e.scope.intro}</p>
      </Section>
      <Section tone="paper">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <H2>{e.scope.inScope.title}</H2>
            <ul className="mt-5 grid gap-2">
              {e.scope.inScope.items.map((i) => (
                <li key={i} className="flex gap-3 rounded-card border border-brand/10 bg-white p-3 text-[15px]"><Icons.check className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />{i}</li>
              ))}
            </ul>
          </div>
          <div>
            <H2>{e.scope.outScope.title}</H2>
            <ul className="mt-5 grid gap-2">
              {e.scope.outScope.items.map((i) => (
                <li key={i} className="rounded-card border border-copper/40 bg-copper-100 p-3 text-[15px] text-ink">{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section tone="cream">
        <H2>{e.scope.independence.title}</H2>
        {e.scope.independence.body.map((p) => <p key={p} className="mt-4 max-w-prose text-[17px] leading-relaxed">{p}</p>)}
        <p className="mt-6 max-w-prose text-sm text-muted">{e.scope.note}</p>
        <div className="mt-8"><ButtonLink href="/contato">{e.scope.title}</ButtonLink></div>
      </Section>
    </>
  );
}
