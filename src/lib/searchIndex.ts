import { getContent } from "./content";
import { listPosts } from "./blog";
import { getPathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export type SearchDoc = { title: string; text: string; href: string; kind: string };

// Indice de busca por idioma, gerado do conteudo (paginas + posts). Servido em /api/search?locale=xx e usado tambem pela busca por IA.
export function buildIndex(locale: Locale): SearchDoc[] {
  const c = getContent(locale);
  const P = (href: Parameters<typeof getPathname>[0]["href"]) => getPathname({ locale, href });
  const docs: SearchDoc[] = [];
  docs.push({ kind: "page", title: c.home.heroTitle, text: [c.home.heroSub, ...c.home.lenses.map((l) => `${l.title}: ${l.text}`), ...c.home.moves.map((m) => `${m.title}: ${m.text}`), c.home.forWhom].join(" "), href: P("/") });
  docs.push({ kind: "page", title: c.consultant.title, text: [c.consultant.intro, ...c.consultant.legal.items, ...c.consultant.management.items, ...c.about.bio].join(" "), href: P("/sobre") });
  for (const s of c.services.items) docs.push({ kind: "service", title: s.name, text: `${s.question} ${s.deliverable} ${s.detail} ${s.timeline} ${s.measures.join(". ")} ${s.inputs.join(". ")}`, href: P({ pathname: "/servicos/[slug]", params: { slug: s.slug } }) });
  for (const s of c.sectors.items) docs.push({ kind: "sector", title: s.name, text: `${s.headline} ${s.analyse.join(". ")} ${s.outcome}`, href: P({ pathname: "/segmentos/[slug]", params: { slug: s.slug } }) });
  docs.push({ kind: "page", title: c.method.title, text: [c.method.intro, ...c.method.families.map((f) => `${f.name}: ${f.fronts.join(", ")}`), ...c.method.rules, c.method.note].join(" "), href: P("/metodo") });
  docs.push({ kind: "page", title: c.people.title, text: [c.people.intro, ...c.people.items.map((i) => `${i.title}: ${i.text} ${i.bullets.join(", ")}`), c.people.note].join(" "), href: `${P("/servicos")}#pessoas` });
  docs.push({ kind: "page", title: c.investors.title, text: `${c.investors.intro} ${c.investors.points.join(". ")}`, href: P("/investidores") });
  docs.push({ kind: "page", title: c.ma.title, text: [c.ma.intro, ...c.ma.sides.flatMap((x) => [x.text, ...x.items]), ...c.ma.steps.map((x) => `${x.title}: ${x.text}`)].join(" "), href: P("/fusoes-e-aquisicoes") });
  for (const lp of c.landings) docs.push({ kind: "page", title: lp.magnet.title, text: `${lp.headline} ${lp.sub} ${lp.magnet.items.join(", ")}`, href: P({ pathname: "/lp/[slug]", params: { slug: lp.slug } }) });
  for (const f of [...c.faq, ...c.faqAnalysis]) docs.push({ kind: "faq", title: f.q, text: f.a, href: P("/faq") });
  docs.push({ kind: "page", title: c.contact.title, text: `${c.contact.intro} ${c.contact.cities}`, href: P("/contato") });
  for (const p of listPosts(locale)) docs.push({ kind: "post", title: p.title, text: `${p.description} ${p.html.replace(/<[^>]+>/g, " ")}`.slice(0, 4000), href: P({ pathname: "/blog/[slug]", params: { slug: p.slug } }) });
  return docs;
}

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

// Palavras interrogativas e de ligacao nos tres idiomas: nao contam como assunto.
const STOP = new Set(["qual","quais","quanto","quantos","quanta","quantas","quando","onde","como","porque","por que","sobre","para","pelo","pela","voces","voce","minha","meus","minhas","meu","isso","esse","essa","deve","pode","posso","preciso","quero","what","which","when","where","how","does","your","their","about","there","that","this","with","cual","cuales","cuando","donde","como","sobre","para","puede","debo","quiero"]);

// O assistente so responde com o conteudo do site: se uma palavra distintiva da pergunta
// nao existe em nenhum documento do indice, o assunto nao esta publicado aqui.
export function corpusCovers(docs: SearchDoc[], q: string) {
  const corpus = norm(docs.map((d) => `${d.title} ${d.text}`).join(" "));
  const terms = norm(q).split(/[^a-z0-9]+/).filter((t) => t.length >= 6 && !STOP.has(t));
  if (!terms.length) return true;
  return terms.every((t) => corpus.includes(t.slice(0, Math.max(6, t.length - 2))));
}

export function search(docs: SearchDoc[], q: string, limit = 8) {
  const terms = norm(q).split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) return [];
  return docs
    .map((d) => {
      const t = norm(d.title), b = norm(d.text);
      let score = 0;
      for (const term of terms) { if (t.includes(term)) score += 5; const n = b.split(term).length - 1; score += Math.min(n, 5); }
      return { d, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ d, score }) => ({ ...d, score, text: snippet(d.text, terms) }));
}

function snippet(text: string, terms: string[]) {
  const n = norm(text); const i = Math.max(0, ...terms.map((t) => n.indexOf(t)).filter((x) => x >= 0));
  const start = Math.max(0, i - 80); return (start > 0 ? "…" : "") + text.slice(start, start + 220).trim() + "…";
}
