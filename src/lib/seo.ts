import { clinic, faq } from "../data/clinic";

type Meta = { titulo: string; descricao: string; indexar: boolean };

const padrao: Meta = {
  titulo: "Walkíria Fernandes | Psicóloga e sexóloga, terapia online (CRP 04/5894)",
  descricao:
    "Terapia sexual e terapia de casal online, para o Brasil e o exterior, com a psicóloga e sexóloga Walkíria Fernandes (CRP 04/5894): baixo desejo feminino, intimidade, dor e dificuldades sexuais, com sigilo e sem julgamento.",
  indexar: true,
};

export function metaDe(rota: string): Meta {
  if (rota === "/")
    return {
      titulo: "Terapia sexual e de casal online | Walkíria Fernandes",
      descricao:
        "Terapia sexual e de casal online para baixo desejo, intimidade e dor, com a psicóloga e sexóloga Walkíria Fernandes (CRP 04/5894). Brasil e exterior.",
      indexar: true,
    };
  if (rota === "/privacidade")
    return {
      titulo: "Privacidade | Walkíria Fernandes",
      descricao: "Como este site trata os seus dados: sem cadastro, sem rastreadores e com contato só pelo WhatsApp.",
      indexar: true,
    };
  if (rota === "/404") return { titulo: "Página não encontrada | Walkíria Fernandes", descricao: padrao.descricao, indexar: false };
  return padrao;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const json = (o: unknown) => JSON.stringify(o).replace(/</g, "\\u003c");

// Dados estruturados: só o que aparece no site. Sem endereço, porque o atendimento é só online.
function dadosDaHome(base: string) {
  const negocio = `${base}/#consultorio`;
  const pessoa = `${base}/#walkiria`;
  const imagem = `${base}/og.jpg`;
  const perfis = [clinic.instagram, clinic.doctoralia].filter(Boolean);
  const temas = [
    "Terapia sexual",
    "Terapia de casal",
    "Baixo desejo sexual feminino",
    "Vaginismo",
    "Ansiedade de desempenho",
    "Terapia Cognitivo-Comportamental",
  ];
  const servico = (nome: string) => ({
    "@type": "Service",
    name: `${nome} online`,
    serviceType: nome,
    provider: { "@id": negocio },
    areaServed: "Brasil e exterior",
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${base}/#site`, url: `${base}/`, name: clinic.nome, inLanguage: "pt-BR", publisher: { "@id": negocio } },
      {
        "@type": "Organization",
        "@id": negocio,
        name: `${clinic.titulo} ${clinic.nome}`,
        description: padrao.descricao,
        url: `${base}/`,
        image: imagem,
        logo: `${base}/apple-touch-icon.png`,
        telephone: `+${clinic.whatsapp}`,
        areaServed: "Brasil e exterior",
        knowsAbout: temas,
        founder: { "@id": pessoa },
        sameAs: perfis,
      },
      {
        "@type": "Person",
        "@id": pessoa,
        name: clinic.nome,
        jobTitle: clinic.titulo,
        identifier: clinic.crp,
        url: `${base}/`,
        image: imagem,
        worksFor: { "@id": negocio },
        knowsAbout: temas,
        sameAs: perfis,
      },
      servico("Terapia sexual"),
      servico("Terapia de casal"),
      {
        "@type": "FAQPage",
        "@id": `${base}/#duvidas`,
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.p, acceptedAnswer: { "@type": "Answer", text: f.r } })),
      },
    ],
  };
}

export function headDe(rota: string): string {
  const m = metaDe(rota);
  const base = clinic.siteUrl;
  // A página de erro não ganha endereço oficial.
  const url = m.indexar ? `${base}${rota}` : "";
  const imagem = `${base}/og.jpg`;
  const linhas = [`<title>${esc(m.titulo)}</title>`, `<meta name="description" content="${esc(m.descricao)}" />`];
  if (url) linhas.push(`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`);
  else linhas.push(`<meta name="robots" content="noindex" />`);
  linhas.push(
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="${esc(clinic.nome)}" />`,
    `<meta property="og:title" content="${esc(m.titulo)}" />`,
    `<meta property="og:description" content="${esc(m.descricao)}" />`,
    `<meta property="og:image" content="${imagem}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(`${clinic.titulo} ${clinic.nome}`)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.titulo)}" />`,
    `<meta name="twitter:description" content="${esc(m.descricao)}" />`,
    `<meta name="twitter:image" content="${imagem}" />`
  );
  if (rota === "/") linhas.push(`<script type="application/ld+json">${json(dadosDaHome(base))}</script>`);
  return linhas.join("\n    ");
}

// Resumo em texto (llms.txt), montado com o mesmo conteúdo que aparece no site.
export function resumoParaIA(): string {
  return [
    `# ${clinic.titulo} ${clinic.nome}`,
    "",
    `> ${padrao.descricao}`,
    "",
    `- Registro: ${clinic.crp}`,
    `- ${clinic.atende}`,
    "",
    "## Links",
    "",
    `- [Site](${clinic.siteUrl}/): terapia sexual e de casal online`,
    `- [Privacidade](${clinic.siteUrl}/privacidade): como o site trata os dados`,
    `- [WhatsApp](https://wa.me/${clinic.whatsapp}): contato`,
    "",
    "## Dúvidas frequentes",
    "",
    ...faq.map((f) => `### ${f.p}\n\n${f.r}\n`),
  ].join("\n");
}
