import { Link } from "@/i18n/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { BRAND, PHONE, EMAIL } from "@/lib/site";

// Layout enxuto das landing pages: sem menu, so marca, conteudo e rodape minimo.
export default function LpLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-brand/10 bg-surface">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" aria-label={BRAND}><BrandLogo variant="full" tone="light" height={42} /></Link>
          <a href={`tel:${PHONE.replace(/\D/g, "")}`} className="text-sm font-medium text-brand">{PHONE}</a>
        </div>
      </header>
      <main>{children}</main>
      <footer className="border-t border-brand/10 bg-graphite-900 py-8 text-center text-xs text-canvas/70">
        <div className="container">© {new Date().getFullYear()} {BRAND} · {EMAIL} · <Link href="/privacidade" className="underline">Privacidade</Link></div>
      </footer>
    </>
  );
}
