// Modelo de conteudo editorial. Um arquivo por idioma (pt.ts, en.ts, es.ts).
// Quando o Payload CMS entrar, estes objetos viram documentos localizados com o mesmo formato.

export type Faq = { q: string; a: string };

export type Service = {
  slug: string; // slug localizado da URL
  key: string; // chave estavel entre idiomas (hreflang e seletor de idioma)
  name: string;
  question: string; // a dor do cliente, em uma frase
  deliverable: string; // o entregavel do produto
  timeline: string;
  price: string; // faixa orientativa, sempre fechada em proposta
  detail: string;
  measures: string[]; // o que o produto mede ou apura
  inputs: string[]; // o que a empresa precisa fornecer
  metaTitle: string;
  metaDescription: string;
};

export type Sector = {
  slug: string; // slug localizado da URL
  key: "hospitais" | "odontologia" | "veterinaria" | "estetica" | "laboratorios"; // chave estavel para hreflang
  name: string;
  short: string; // para cards
  headline: string;
  analyse: string[];
  outcome: string;
  metaTitle: string;
  metaDescription: string;
  imageBrief: string; // descricao da foto prevista (mostrada no quadro ate a imagem existir)
  image?: string;
};

export type Consultant = {
  eyebrow: string;
  title: string;
  intro: string;
  legal: { label: string; items: string[] };
  management: { label: string; items: string[] };
  cta: string;
};

export type People = {
  eyebrow: string;
  title: string;
  intro: string;
  items: { title: string; text: string; bullets: string[] }[];
  note: string;
};

export type Landing = {
  slug: string; // igual em todos os idiomas (chave estavel)
  sectorKey: Sector["key"];
  name: string;
  headline: string;
  sub: string;
  pains: { title: string; text: string }[];
  magnet: { title: string; intro: string; items: string[] };
  cta: string;
  metaTitle: string;
  metaDescription: string;
};

export type MA = {
  metaTitle: string; metaDescription: string; title: string; intro: string;
  signals: { n: string; text: string }[];
  sides: { title: string; text: string; items: string[] }[];
  steps: { title: string; text: string }[];
  cta: string;
};

export type SiteContent = {
  meta: { title: string; description: string; ogLocale: string };
  images: { services: string; method: string; investors: string; contact: string; blog: string; people: string };
  consultant: Consultant;
  people: People;
  home: {
    heroTitle: string;
    heroSub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    lenses: { title: string; text: string }[];
    drivers: { title: string; text: string }[];
    moves: { n: string; title: string; text: string }[];
    forWhom: string;
    proof: { title: string; text: string };
    finalTitle: string;
    finalSub: string;
    finalCta: string;
  };
  services: { metaTitle: string; metaDescription: string; title: string; intro: string; inputsNote: string; items: Service[]; faq: Faq[] };
  sectors: { metaTitle: string; metaDescription: string; title: string; intro: string; items: Sector[] };
  method: { metaTitle: string; metaDescription: string; title: string; intro: string; families: { name: string; fronts: string[] }[]; rules: string[]; note: string };
  about: { metaTitle: string; metaDescription: string; title: string; name: string; bio: string[]; credentials: string[]; network: string; sections: { title: string; items: string[] }[] };
  investors: { metaTitle: string; metaDescription: string; title: string; intro: string; points: string[]; cta: string };
  contact: { metaTitle: string; metaDescription: string; title: string; intro: string; cities: string; phone: string; email: string; sectorOptions: string[] };
  legal: { privacy: { metaDescription: string; title: string; body: string[] }; cookies: { metaDescription: string; title: string; body: string[] }; terms: { metaDescription: string; title: string; body: string[] } };
  faq: Faq[];
  faqAnalysis: Faq[];
  landings: Landing[];
  ma: MA;
};
