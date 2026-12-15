"use client";
import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import { whatsappHref } from "@/lib/site";
import { SearchButton } from "./SearchDialog";
import { Icons } from "./icons";
import { BrandLogo } from "./BrandLogo";

const items = [
  { href: "/servicos", key: "services" },
  { href: "/segmentos", key: "sectors" },
  { href: "/metodo", key: "method" },
  { href: "/sobre", key: "about" },
  { href: "/investidores", key: "investors" },
  { href: "/fusoes-e-aquisicoes", key: "ma" },
  { href: "/parceiros", key: "partners" },
  { href: "/blog", key: "blog" },
] as const;

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const wa = whatsappHref(locale === "pt" ? "Olá, quero solicitar uma due diligence." : locale === "es" ? "Hola, quiero solicitar una due diligence." : "Hello, I would like to request a due diligence.");

  return (
    <header className="sticky top-0 z-40 border-b border-brand/10 bg-surface/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center" aria-label="Dr Oliveira Consultores Associados">
          <BrandLogo variant="full" tone="light" height={44} className="h-9 w-auto shrink-0 sm:h-11" />
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium text-brand xl:flex" aria-label="Principal">
          {items.map((i) => (
            <Link key={i.key} href={i.href} className="whitespace-nowrap border-b-2 border-transparent py-1 hover:border-copper focus-visible:outline focus-visible:outline-2 focus-visible:outline-copper">
              {t(i.key)}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 xl:flex">
          <SearchButton className="rounded border border-brand/20 px-3 py-2 text-sm text-muted hover:bg-canvas" label="⌘K" />
          <Link href="/area-do-cliente" className="flex h-9 w-9 items-center justify-center rounded border border-brand/20 text-brand hover:bg-canvas" aria-label={t("client")} title={t("client")}><Icons.user className="h-5 w-5" /></Link>
          <LanguageSwitcher />
          <Link href="/contato" className="whitespace-nowrap rounded bg-copper px-3 py-2 text-sm font-semibold text-white hover:bg-copper-600">
            {t("cta")}
          </Link>
        </div>
        <button className="rounded border border-brand/20 px-3 py-2 text-sm xl:hidden" aria-expanded={open} aria-controls="menu-mobile" onClick={() => setOpen(!open)}>
          {open ? t("close") : t("menu")}
        </button>
      </div>
      {open && (
        <div id="menu-mobile" className="border-t border-brand/10 bg-surface xl:hidden">
          <nav className="container flex flex-col gap-1 py-3" aria-label="Principal">
            {items.map((i) => (
              <Link key={i.key} href={i.href} className="rounded px-2 py-2 text-brand hover:bg-canvas" onClick={() => setOpen(false)}>
                {t(i.key)}
              </Link>
            ))}
            <Link href="/area-do-cliente" className="flex items-center gap-2 rounded px-2 py-2 text-brand hover:bg-canvas" onClick={() => setOpen(false)}><Icons.user className="h-5 w-5" />{t("client")}</Link>
            <Link href="/ia" className="rounded px-2 py-2 text-brand hover:bg-canvas" onClick={() => setOpen(false)}>{t("ai")}</Link>
            <Link href="/contato" className="mt-2 rounded bg-copper px-4 py-2 text-center font-semibold text-white" onClick={() => setOpen(false)}>
              {t("cta")}
            </Link>
            <div className="mt-3 flex items-center justify-between">
              <LanguageSwitcher />
              <a href={wa} className="text-sm font-medium text-brand underline">{t("whatsapp")}</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
