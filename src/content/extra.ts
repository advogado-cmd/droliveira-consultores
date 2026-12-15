// Conteudo das paginas institucionais novas: escopo e independencia, parceiros e canal de contadores.
// Um bloco por idioma, no mesmo formato dos arquivos de conteudo principais.

export type ExtraPages = {
  scope: {
    metaTitle: string; metaDescription: string; title: string; intro: string;
    inScope: { title: string; items: string[] };
    outScope: { title: string; items: string[] };
    independence: { title: string; body: string[] };
    note: string;
  };
  partners: {
    metaTitle: string; metaDescription: string; title: string; intro: string;
    engine: { eyebrow: string; title: string; body: string[]; url: string; cta: string };
    items: { name: string; url: string; role: string; text: string; front: string; disclosure?: string }[];
    note: string;
  };
  accountants: {
    metaTitle: string; metaDescription: string; title: string; intro: string;
    blocks: { title: string; text: string; items: string[] }[];
    simulator: { title: string; intro: string; payroll: string; revenue: string; result: string; anexoIII: string; anexoV: string; note: string; cta: string };
  };
};

const pt: ExtraPages = {
  scope: {
    metaTitle: "Escopo e independência · Dr Oliveira Consultores Associados",
    metaDescription: "O que a consultoria faz e o que não faz: escopo gerencial, financeiro, operacional e analítico, com independência em relação ao jurídico e ao contábil do cliente.",
    title: "Escopo e independência",
    intro: "Trabalhamos no plano gerencial, financeiro, operacional e analítico. Toda a entrega é feita em forma de medição, apuração documental e plano de execução, para que a administração decida com número na mão. Nada do que entregamos substitui atividade privativa de advocacia, medicina, odontologia, medicina veterinária ou contabilidade registrada.",
    inScope: {
      title: "O que está no nosso escopo",
      items: [
        "Auditoria operacional e de integridade de receita, apurada sobre notas fiscais, relatórios e contratos",
        "Mapeamento de risco operacional e de conformidade, item a item, com norma citada e datada",
        "Leitura de mercado, concorrência, precificação e posicionamento",
        "Diagnóstico organizacional, indicadores de pessoas e gestão de riscos psicossociais no plano coletivo",
        "Planos de execução com responsável, custo estimado e prazo, e acompanhamento mensal dos indicadores",
      ],
    },
    outScope: {
      title: "O que está fora do nosso escopo",
      items: [
        "Consultoria e parecer jurídico, representação, peticionamento ou defesa em processo ou procedimento",
        "Escrituração contábil, demonstrações contábeis e obrigações acessórias de competência do contador",
        "Conduta clínica, diagnóstico, prescrição ou qualquer ato privativo de profissional de saúde",
        "Garantia de resultado, de recuperação de valores ou de decisão favorável de qualquer órgão",
      ],
    },
    independence: {
      title: "Como nos relacionamos com o jurídico e o contábil do cliente",
      body: [
        "Quando a execução de uma frente exige ato privativo, o trabalho é entregue ao profissional que representa a empresa. Atuamos em conjunto com o jurídico e o contábil que o cliente já tem, fornecendo a apuração, os documentos organizados e o plano, e acompanhando a execução pelo lado da gestão.",
        "A empresa contratante tem liberdade absoluta para acionar o seu jurídico interno, o seu contador ou qualquer profissional de sua preferência. Não há indicação exclusiva, comissionamento, participação em honorários de terceiros nem qualquer forma de remuneração por encaminhamento.",
        "Se a empresa não tiver assessoria constituída para alguma frente, informamos quais competências o trabalho exige e a escolha do profissional é inteiramente dela.",
      ],
    },
    note: "Esta página existe para deixar a fronteira explícita antes da contratação. Ela vale para todos os produtos, em todos os idiomas do site.",
  },
  partners: {
    metaTitle: "Parceiros estratégicos · Dr Oliveira Consultores Associados",
    metaDescription: "Telepat.IA, Carliane e Giiinga: empresas parceiras que potencializam frentes específicas da Matriz DRO 360, sempre com contratação autônoma.",
    title: "Parceiros estratégicos",
    intro: "A consultoria conduz a apuração e o plano. Quando uma frente exige capacidade técnica especializada, trabalhamos com empresas parceiras. A contratação de qualquer parceiro é sempre opcional, autônoma e regida por contrato próprio entre a empresa e o parceiro.",
    engine: {
      eyebrow: "Tecnologia metodológica",
      title: "Giiinga é o motor de execução do método DRO 360",
      body: [
        "A Dr Oliveira Consultores desenha e audita o método: o que se mede, com que documento se comprova e em que ordem se resolve. A Giiinga é a camada de tecnologia que executa esse método — instrumenta a coleta, constrói os produtos digitais, os painéis e a presença de marca que saem do diagnóstico.",
        "São duas empresas distintas, com contratos próprios. A relação é metodológica: o método é da consultoria, a execução tecnológica é da Giiinga. Contratar a implementação pela Giiinga é opcional e não altera o escopo nem o preço da apuração.",
      ],
      url: "https://giiinga.com.br",
      cta: "Conhecer a Giiinga",
    },
    items: [
      { name: "Telepat.IA", url: "https://telepat.ia.br", role: "Tecnologia e engenharia de inteligência artificial", text: "Arquitetura determinística de IA, confiabilidade, auditoria de prompts e de dados e automação segura para operações de saúde.", front: "Frente de Dados e IA · produtos de Governança de IA e Dados e de Implementação Estratégica", disclosure: "Transparência: Carlos Fernando Lopes de Oliveira participa societariamente da Telepat.IA. A contratação da plataforma é sempre opcional e independente da contratação da consultoria." },
      { name: "Carliane", url: "https://carliane.com.br", role: "Mentoria executiva e advisory", text: "Liderança C-level, estruturação de diretorias clínicas, governança de pessoas e cultura organizacional.", front: "Eixo de Organização e Pessoas · produtos de Diagnóstico Organizacional e NR-1 e de Implementação Estratégica" },
      { name: "Giiinga", url: "https://giiinga.com.br", role: "Tecnologia metodológica e execução digital", text: "Motor de execução do método DRO 360: produtos digitais, sites, painéis e presença de marca, do design ao deploy.", front: "Frente de Posicionamento e presença digital · Implementação Estratégica" },
    ],
    note: "Nenhum parceiro tem exclusividade. A empresa contratante pode usar os próprios fornecedores em qualquer frente, sem impacto no escopo ou no preço do nosso trabalho.",
  },
  accountants: {
    metaTitle: "Para escritórios contábeis · Dr Oliveira Consultores Associados",
    metaDescription: "Programa de parceria para escritórios contábeis de saúde e pet/vet: parceria comercial, formação na Matriz DRO 360 e simulador de triagem de Fator R.",
    title: "Para escritórios contábeis de saúde e pet/vet",
    intro: "O contador é quem vê primeiro o sintoma: o enquadramento que não fecha, a glosa que derruba o faturamento, a folha que empurra a alíquota para cima. O que falta, quase sempre, é a apuração operacional que transforma esse sintoma em projeto. É esse o espaço da parceria.",
    blocks: [
      { title: "Parceria comercial", text: "Programa de indicação com remuneração recorrente e transparente sobre projetos de consultoria operacional e de ciclo de receita originados pelo escritório.", items: ["Remuneração de 10% a 15% sobre o projeto, definida em contrato", "Escopo e preço apresentados em conjunto ao cliente", "Sem exclusividade e sem interferência no trabalho contábil"] },
      { title: "Academia DRO 360 para contadores", text: "Formação de 8 horas sobre a leitura operacional das empresas de saúde: o que medir, onde a receita vaza e como apresentar o achado ao cliente.", items: ["Matriz DRO 360: quatro famílias e catorze frentes", "Ciclo de receita, glosa e contratos com operadoras", "Enquadramento, Fator R e efeitos da reforma tributária"] },
      { title: "Ferramenta gratuita de triagem", text: "Simulador rápido para marcar, em minutos, se a empresa do seu cliente merece uma apuração mais profunda.", items: ["Relação folha sobre receita e efeito do Fator R", "Indício de enquadramento incompatível com a atividade", "Sinais de glosa e de prazo de recebimento fora da faixa do setor"] },
    ],
    simulator: {
      title: "Simulador de triagem: Fator R",
      intro: "A relação entre folha e receita bruta dos últimos doze meses decide se a atividade é tributada pelo Anexo III ou pelo Anexo V do Simples Nacional. Simule abaixo. O resultado é orientativo e não substitui a apuração.",
      payroll: "Folha dos últimos 12 meses (R$)",
      revenue: "Receita bruta dos últimos 12 meses (R$)",
      result: "Fator R",
      anexoIII: "Igual ou acima de 28%: tende ao Anexo III, de alíquota inicial menor. Vale apurar se o enquadramento aplicado está correto.",
      anexoV: "Abaixo de 28%: tende ao Anexo V, de alíquota inicial maior. Vale apurar o desenho de pró-labore, contratação e estrutura societária.",
      note: "Simulação orientativa, feita apenas no seu navegador. Nenhum dado é enviado ou armazenado.",
      cta: "Falar sobre uma parceria",
    },
  },
};

const en: ExtraPages = {
  scope: {
    metaTitle: "Scope and independence · Dr Oliveira Consultores Associados",
    metaDescription: "What the consultancy does and does not do: a managerial, financial, operational and analytical scope, independent from the client's legal and accounting advisers.",
    title: "Scope and independence",
    intro: "We work at the managerial, financial, operational and analytical level. Everything we deliver takes the form of measurement, documentary evidence and an execution plan, so that management decides with numbers in hand. Nothing we deliver replaces activities reserved by law to attorneys, physicians, dentists, veterinarians or registered accountants.",
    inScope: {
      title: "What is in our scope",
      items: [
        "Operational and revenue integrity audit, calculated on invoices, reports and contracts",
        "Operational and compliance risk mapping, item by item, with the rule cited and dated",
        "Market, competition, pricing and positioning analysis",
        "Organisational diagnosis, people indicators and psychosocial risk management at the collective level",
        "Execution plans with owner, estimated cost and deadline, plus monthly follow-up of the indicators",
      ],
    },
    outScope: {
      title: "What is outside our scope",
      items: [
        "Legal advice or opinions, representation, filings or defence in any proceeding",
        "Bookkeeping, financial statements and ancillary obligations that belong to the accountant",
        "Clinical conduct, diagnosis, prescription or any act reserved to a health professional",
        "Any guarantee of results, of recovered amounts or of a favourable decision by any authority",
      ],
    },
    independence: {
      title: "How we work with the client's legal and accounting advisers",
      body: [
        "When executing a workstream requires an act reserved by law, the work is handed to the professional who represents the company. We work alongside the legal and accounting advisers the client already has, providing the analysis, the organised documents and the plan, and following execution from the management side.",
        "The contracting company is entirely free to use its in-house legal team, its accountant or any professional it prefers. There is no exclusive referral, no commission, no share in third-party fees and no compensation of any kind for sending work.",
        "If the company has no adviser appointed for a given workstream, we state which competencies the work requires, and the choice of professional is entirely theirs.",
      ],
    },
    note: "This page exists to make the boundary explicit before engagement. It applies to every product, in every language of this site.",
  },
  partners: {
    metaTitle: "Strategic partners · Dr Oliveira Consultores Associados",
    metaDescription: "Telepat.IA, Carliane and Giiinga: partner companies that strengthen specific fronts of the DRO 360 Matrix, always contracted independently.",
    title: "Strategic partners",
    intro: "The consultancy runs the analysis and the plan. When a workstream requires specialised technical capacity, we work with partner companies. Engaging any partner is always optional, independent and governed by a separate contract between the company and that partner.",
    engine: {
      eyebrow: "Methodological technology",
      title: "Giiinga is the execution engine of the DRO 360 method",
      body: [
        "Dr Oliveira Consultores designs and audits the method: what gets measured, which document proves it and in which order it gets fixed. Giiinga is the technology layer that executes that method — it instruments the data collection and builds the digital products, dashboards and brand presence that come out of the diagnosis.",
        "They are two separate companies, each with its own contract. The relationship is methodological: the method belongs to the consultancy, the technological execution to Giiinga. Hiring Giiinga for implementation is optional and changes neither the scope nor the price of the assessment.",
      ],
      url: "https://giiinga.com.br",
      cta: "Visit Giiinga",
    },
    items: [
      { name: "Telepat.IA", url: "https://telepat.ia.br", role: "Artificial intelligence engineering", text: "Deterministic AI architecture, reliability, prompt and data auditing, and safe automation for healthcare operations.", front: "Data and AI front · AI and Data Governance and Strategic Implementation products", disclosure: "Disclosure: Carlos Fernando Lopes de Oliveira holds an equity interest in Telepat.IA. Engaging the platform is always optional and independent from engaging the consultancy." },
      { name: "Carliane", url: "https://carliane.com.br", role: "Executive mentoring and advisory", text: "C-level leadership, clinical board structuring, people governance and organisational culture.", front: "Organisation and People axis · Organisational Diagnosis and NR-1 and Strategic Implementation products" },
      { name: "Giiinga", url: "https://giiinga.com.br", role: "Methodological technology and digital execution", text: "Execution engine of the DRO 360 method: digital products, websites, dashboards and brand presence, from design to deploy.", front: "Positioning and digital presence front · Strategic Implementation" },
    ],
    note: "No partner holds exclusivity. The contracting company may use its own suppliers on any front, with no impact on our scope or price.",
  },
  accountants: {
    metaTitle: "For accounting firms · Dr Oliveira Consultores Associados",
    metaDescription: "Partnership programme for accounting firms serving healthcare and pet/vet businesses: commercial partnership, DRO 360 training and a Fator R screening simulator.",
    title: "For accounting firms in healthcare and pet/vet",
    intro: "The accountant sees the symptom first: a registration that does not match, denials eating into revenue, payroll pushing the rate up. What is usually missing is the operational analysis that turns that symptom into a project. That is where the partnership sits.",
    blocks: [
      { title: "Commercial partnership", text: "Referral programme with recurring, transparent compensation on operational and revenue-cycle consulting projects originated by the firm.", items: ["10% to 15% of the project, set out in a contract", "Scope and price presented to the client together", "No exclusivity and no interference in the accounting work"] },
      { title: "DRO 360 Academy for accountants", text: "An eight-hour programme on reading healthcare companies operationally: what to measure, where revenue leaks and how to present the finding to the client.", items: ["DRO 360 Matrix: four families and fourteen fronts", "Revenue cycle, denials and payer contracts", "Tax regime, the Fator R rule and the effects of tax reform"] },
      { title: "Free screening tool", text: "A quick simulator to flag, in minutes, whether your client's company deserves a deeper analysis.", items: ["Payroll to revenue ratio and the Fator R effect", "Signs of a registration incompatible with the activity", "Denial and days-to-payment signals outside the sector band"] },
    ],
    simulator: {
      title: "Screening simulator: Fator R",
      intro: "The ratio between payroll and gross revenue over the last twelve months decides whether the activity is taxed under Annex III or Annex V of Simples Nacional. Simulate below. The result is indicative and does not replace the analysis.",
      payroll: "Payroll, last 12 months (BRL)",
      revenue: "Gross revenue, last 12 months (BRL)",
      result: "Fator R",
      anexoIII: "At or above 28%: tends to Annex III, with a lower starting rate. Worth checking whether the applied regime is correct.",
      anexoV: "Below 28%: tends to Annex V, with a higher starting rate. Worth reviewing partner compensation, hiring and corporate structure.",
      note: "Indicative simulation, run entirely in your browser. No data is sent or stored.",
      cta: "Talk about a partnership",
    },
  },
};

const es: ExtraPages = {
  scope: {
    metaTitle: "Alcance e independencia · Dr Oliveira Consultores Associados",
    metaDescription: "Qué hace y qué no hace la consultoría: alcance gerencial, financiero, operativo y analítico, independiente del jurídico y del contable del cliente.",
    title: "Alcance e independencia",
    intro: "Trabajamos en el plano gerencial, financiero, operativo y analítico. Todo lo que entregamos toma la forma de medición, evidencia documental y plan de ejecución, para que la administración decida con números en la mano. Nada de lo que entregamos sustituye actividades privativas de la abogacía, la medicina, la odontología, la veterinaria o la contabilidad registrada.",
    inScope: {
      title: "Qué está en nuestro alcance",
      items: [
        "Auditoría operativa y de integridad de ingresos, calculada sobre facturas, informes y contratos",
        "Mapeo de riesgo operativo y de cumplimiento, ítem por ítem, con la norma citada y fechada",
        "Lectura de mercado, competencia, precios y posicionamiento",
        "Diagnóstico organizacional, indicadores de personas y gestión de riesgos psicosociales en el plano colectivo",
        "Planes de ejecución con responsable, costo estimado y plazo, y seguimiento mensual de los indicadores",
      ],
    },
    outScope: {
      title: "Qué queda fuera de nuestro alcance",
      items: [
        "Asesoría o dictamen jurídico, representación, presentaciones o defensa en cualquier proceso",
        "Teneduría de libros, estados contables y obligaciones accesorias propias del contador",
        "Conducta clínica, diagnóstico, prescripción o cualquier acto privativo de un profesional de salud",
        "Garantía de resultado, de recuperación de valores o de decisión favorable de cualquier órgano",
      ],
    },
    independence: {
      title: "Cómo nos relacionamos con el jurídico y el contable del cliente",
      body: [
        "Cuando la ejecución de un frente exige un acto privativo, el trabajo se entrega al profesional que representa a la empresa. Actuamos junto al jurídico y al contable que el cliente ya tiene, aportando el análisis, los documentos organizados y el plan, y acompañando la ejecución desde la gestión.",
        "La empresa contratante tiene libertad absoluta para recurrir a su jurídico interno, a su contador o a cualquier profesional de su preferencia. No hay indicación exclusiva, comisión, participación en honorarios de terceros ni remuneración alguna por derivación.",
        "Si la empresa no tiene asesoría constituida para algún frente, informamos qué competencias exige el trabajo y la elección del profesional es enteramente suya.",
      ],
    },
    note: "Esta página existe para dejar la frontera explícita antes de la contratación. Vale para todos los productos, en todos los idiomas del sitio.",
  },
  partners: {
    metaTitle: "Socios estratégicos · Dr Oliveira Consultores Associados",
    metaDescription: "Telepat.IA, Carliane y Giiinga: empresas socias que potencian frentes específicos de la Matriz DRO 360, siempre con contratación autónoma.",
    title: "Socios estratégicos",
    intro: "La consultoría conduce el análisis y el plan. Cuando un frente exige capacidad técnica especializada, trabajamos con empresas socias. La contratación de cualquier socio es siempre opcional, autónoma y regida por un contrato propio entre la empresa y ese socio.",
    engine: {
      eyebrow: "Tecnología metodológica",
      title: "Giiinga es el motor de ejecución del método DRO 360",
      body: [
        "Dr Oliveira Consultores diseña y audita el método: qué se mide, con qué documento se comprueba y en qué orden se resuelve. Giiinga es la capa de tecnología que ejecuta ese método — instrumenta la recolección y construye los productos digitales, los paneles y la presencia de marca que salen del diagnóstico.",
        "Son dos empresas distintas, con contratos propios. La relación es metodológica: el método es de la consultoría, la ejecución tecnológica es de Giiinga. Contratar la implementación con Giiinga es opcional y no altera el alcance ni el precio del levantamiento.",
      ],
      url: "https://giiinga.com.br",
      cta: "Conocer Giiinga",
    },
    items: [
      { name: "Telepat.IA", url: "https://telepat.ia.br", role: "Tecnología e ingeniería de inteligencia artificial", text: "Arquitectura determinística de IA, confiabilidad, auditoría de prompts y datos y automatización segura para operaciones de salud.", front: "Frente de Datos e IA · productos de Gobernanza de IA y Datos e Implementación Estratégica", disclosure: "Transparencia: Carlos Fernando Lopes de Oliveira participa societariamente en Telepat.IA. La contratación de la plataforma es siempre opcional e independiente de la contratación de la consultoría." },
      { name: "Carliane", url: "https://carliane.com.br", role: "Mentoría ejecutiva y advisory", text: "Liderazgo C-level, estructuración de direcciones clínicas, gobernanza de personas y cultura organizacional.", front: "Eje de Organización y Personas · productos de Diagnóstico Organizacional y NR-1 e Implementación Estratégica" },
      { name: "Giiinga", url: "https://giiinga.com.br", role: "Tecnología metodológica y ejecución digital", text: "Motor de ejecución del método DRO 360: productos digitales, sitios, paneles y presencia de marca, del diseño al deploy.", front: "Frente de Posicionamiento y presencia digital · Implementación Estratégica" },
    ],
    note: "Ningún socio tiene exclusividad. La empresa contratante puede usar sus propios proveedores en cualquier frente, sin impacto en el alcance ni en el precio de nuestro trabajo.",
  },
  accountants: {
    metaTitle: "Para estudios contables · Dr Oliveira Consultores Associados",
    metaDescription: "Programa de alianza para estudios contables de salud y pet/vet: alianza comercial, formación en la Matriz DRO 360 y simulador de Fator R.",
    title: "Para estudios contables de salud y pet/vet",
    intro: "El contador es quien ve primero el síntoma: el encuadre que no cierra, la glosa que derriba la facturación, la nómina que empuja la alícuota hacia arriba. Lo que suele faltar es el análisis operativo que convierte ese síntoma en proyecto. Ahí está la alianza.",
    blocks: [
      { title: "Alianza comercial", text: "Programa de derivación con remuneración recurrente y transparente sobre proyectos de consultoría operativa y de ciclo de ingresos originados por el estudio.", items: ["Remuneración del 10% al 15% del proyecto, definida por contrato", "Alcance y precio presentados en conjunto al cliente", "Sin exclusividad y sin interferencia en el trabajo contable"] },
      { title: "Academia DRO 360 para contadores", text: "Formación de 8 horas sobre la lectura operativa de las empresas de salud: qué medir, dónde se fugan los ingresos y cómo presentar el hallazgo al cliente.", items: ["Matriz DRO 360: cuatro familias y catorce frentes", "Ciclo de ingresos, glosa y contratos con aseguradoras", "Encuadre, Fator R y efectos de la reforma tributaria"] },
      { title: "Herramienta gratuita de triaje", text: "Simulador rápido para marcar, en minutos, si la empresa de su cliente merece un análisis más profundo.", items: ["Relación nómina sobre ingresos y efecto del Fator R", "Indicios de encuadre incompatible con la actividad", "Señales de glosa y plazo de cobro fuera de la franja del sector"] },
    ],
    simulator: {
      title: "Simulador de triaje: Fator R",
      intro: "La relación entre nómina e ingresos brutos de los últimos doce meses decide si la actividad tributa por el Anexo III o por el Anexo V del Simples Nacional. Simule abajo. El resultado es orientativo y no sustituye el análisis.",
      payroll: "Nómina de los últimos 12 meses (R$)",
      revenue: "Ingresos brutos de los últimos 12 meses (R$)",
      result: "Fator R",
      anexoIII: "Igual o por encima del 28%: tiende al Anexo III, de alícuota inicial menor. Conviene verificar si el encuadre aplicado es correcto.",
      anexoV: "Por debajo del 28%: tiende al Anexo V, de alícuota inicial mayor. Conviene revisar el diseño de retiro de socios, contratación y estructura societaria.",
      note: "Simulación orientativa, hecha solo en su navegador. Ningún dato se envía ni se almacena.",
      cta: "Hablar sobre una alianza",
    },
  },
};

const all: Record<string, ExtraPages> = { pt, en, es };

export function getExtra(locale: string): ExtraPages {
  return all[locale] ?? pt;
}
