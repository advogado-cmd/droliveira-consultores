import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BRAND, SOCIALS, PHONE, EMAIL } from "@/lib/site";
import { Icons } from "./icons";
import { BrandLogo } from "./BrandLogo";
import InstallApp from "./InstallApp";

export default function Footer() {
  const t = useTranslations("footer");
  const n = useTranslations("nav");
  return (
    <footer className="mt-20 border-t-4 border-copper bg-graphite-950 pb-16 text-canvas lg:pb-0">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <BrandLogo variant="full" tone="dark" height={56} />
          <p className="mt-4 max-w-md font-display text-lg text-canvas/90">{t("tagline")}</p>
          <p className="mt-3 text-sm text-canvas/70">{t("cities")}</p>
          <p className="mt-4 text-sm text-canvas/80"><a href={`tel:${PHONE.replace(/\D/g, "")}`} className="hover:text-copper">{PHONE}</a> · <a href={`mailto:${EMAIL}`} className="hover:text-copper">{EMAIL}</a></p>
          <ul className="mt-4 flex gap-3" aria-label="Redes sociais">
            {SOCIALS.map((s) => { const I = Icons[s.name.toLowerCase() as "linkedin" | "instagram" | "youtube" | "facebook"]; return <li key={s.name}><a href={s.href} target="_blank" rel="noopener" aria-label={s.name} className="flex h-9 w-9 items-center justify-center rounded border border-canvas/30 text-canvas hover:border-copper hover:text-copper"><I className="h-5 w-5" /></a></li>; })}
          </ul>
          <div className="mt-4"><InstallApp /></div>
        </div>
        <nav aria-label="Rodapé" className="text-sm">
          <ul className="space-y-2">
            <li><Link href="/servicos" className="hover:text-copper">{n("services")}</Link></li>
            <li><Link href="/segmentos" className="hover:text-copper">{n("sectors")}</Link></li>
            <li><Link href="/metodo" className="hover:text-copper">{n("method")}</Link></li>
            <li><Link href="/sobre" className="hover:text-copper">{n("about")}</Link></li>
            <li><Link href="/investidores" className="hover:text-copper">{n("investors")}</Link></li>
            <li><Link href="/fusoes-e-aquisicoes" className="hover:text-copper">{n("ma")}</Link></li>
            <li><Link href="/contato" className="hover:text-copper">{n("contact")}</Link></li>
            <li><Link href="/parceiros" className="hover:text-copper">{n("partners")}</Link></li>
            <li><Link href="/escopo-e-independencia" className="hover:text-copper">{n("scope")}</Link></li>
            <li><Link href="/para-contadores" className="hover:text-copper">{n("accountants")}</Link></li>
            <li><Link href="/blog" className="hover:text-copper">{n("blog")}</Link></li>
            <li><Link href="/faq" className="hover:text-copper">{n("faq")}</Link></li>
            <li><Link href="/ia" className="hover:text-copper">{n("ai")}</Link></li>
            <li><Link href="/area-do-cliente" className="hover:text-copper">{n("client")}</Link></li>
          </ul>
        </nav>
        <div className="text-sm">
          <p className="mb-2 text-xs uppercase tracking-widest text-copper">{t("legal")}</p>
          <ul className="space-y-2">
            <li><Link href="/privacidade" className="hover:text-copper">{t("privacy")}</Link></li>
            <li><Link href="/cookies" className="hover:text-copper">{t("cookies")}</Link></li>
            <li><Link href="/termos" className="hover:text-copper">{t("terms")}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-canvas/15">
        <div className="container flex flex-col gap-2 py-5 text-xs text-canvas/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {BRAND}. {t("rights")}</p>
          <p className="max-w-lg">{t("disclaimer")}</p>
          <p className="flex items-center gap-2">
            <span>{t("poweredBy")}</span>
            <a href="https://giiinga.com.br" target="_blank" rel="noopener" className="flex items-center gap-1.5 text-canvas/80 hover:text-copper">
              <Image src="/giiinga-symbol.svg" alt="Giiinga" width={16} height={16} className="h-4 w-4" />
              <span>Giiinga</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
