// Dados corporativos da pessoa juridica da Consultoria, usados em politicas, rodape, contato e JSON-LD.
// Enquanto a constituicao nao esta concluida, os campos trazem o estado real, sem placeholder entre colchetes.
export const COMPANY = {
  brand: "Dr Oliveira Consultores Associados",
  legalName: "Dr Oliveira Consultores Associados (sociedade em constituição)",
  taxId: "", // CNPJ: preencher assim que o registro for emitido
  taxIdLabel: {
    pt: "CNPJ em processo de registro; publicado nesta página assim que emitido.",
    en: "Tax ID registration in progress; published on this page as soon as it is issued.",
    es: "Registro fiscal en trámite; se publicará en esta página en cuanto sea emitido.",
  },
  address: {
    city: "São Paulo",
    state: "SP",
    country: "BR",
    line: "São Paulo (operação principal) · Recife (base Nordeste)",
  },
  phone: "+55 11 99858-6777",
  email: "droliveira@droliveiraconsultores.com.br",
  dpoEmail: "droliveira@droliveiraconsultores.com.br",
  linkedin: "https://www.linkedin.com/in/carlos-fernando-lopes-de-oliveira/",
} as const;

export const CITIES = {
  pt: "São Paulo · Recife · Brasil e América Latina",
  en: "São Paulo · Recife · Brazil and Latin America",
  es: "São Paulo · Recife · Brasil y América Latina",
} as const;
