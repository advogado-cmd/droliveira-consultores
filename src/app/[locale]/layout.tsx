import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { getContent } from "@/lib/content";
import { buildAlternates, ogLocaleFor } from "@/lib/seo";
import { SITE_URL, BRAND, CONSULTANT } from "@/lib/site";
import { COMPANY } from "@/lib/company";
import CookieBanner from "@/components/CookieBanner";
import { SearchProvider } from "@/components/SearchDialog";
import { JsonLd } from "@/components/ui";
import "../globals.css";

const display = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-mono", display: "swap" });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const c = getContent(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: c.meta.title, template: `%s · ${BRAND}` },
    description: c.meta.description,
    alternates: buildAlternates(locale as Locale, { pathname: "/" }),
    openGraph: { type: "website", siteName: BRAND, locale: ogLocaleFor(locale), title: c.meta.title, description: c.meta.description, images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image" },
    manifest: "/manifest.webmanifest",
    appleWebApp: { capable: true, title: BRAND, statusBarStyle: "black-translucent" },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const org = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: BRAND,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/marca-dro-consultores.svg`,
    image: `${SITE_URL}/opengraph-image.png`,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    sameAs: [COMPANY.linkedin],
    areaServed: "BR",
    founder: { "@type": "Person", name: CONSULTANT },
    knowsAbout: ["Healthcare management consulting", "Due diligence", "Regulatory compliance mapping", "Business strategy"],
    address: [
      { "@type": "PostalAddress", addressLocality: "São Paulo", addressRegion: "SP", addressCountry: "BR" },
      { "@type": "PostalAddress", addressLocality: "Recife", addressRegion: "PE", addressCountry: "BR" },
    ],
  };

  return (
    <html lang={locale === "pt" ? "pt-BR" : locale} className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="font-sans">
        <NextIntlClientProvider>
          <SearchProvider>
                    {children}
          <CookieBanner />
          <JsonLd data={org} />
          </SearchProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
