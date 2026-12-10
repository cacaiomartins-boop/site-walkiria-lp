// Todos os textos, links e contatos do site ficam aqui. Para mudar algo, é só editar este arquivo.

export const clinic = {
  nome: "Walkíria Fernandes",
  primeiroNome: "Walkíria",
  titulo: "Psicóloga e sexóloga",
  crp: "CRP 04/5894",
  // PENDENTE: ela não passou o WhatsApp. O Doctoralia só mostra "(31) 99240..." (número cortado).
  // Trocar aqui (só dígitos, com 55 na frente) assim que ela confirmar.
  whatsapp: "5531999999999",
  whatsappVisivel: "",
  email: "", // PENDENTE: ela não passou e-mail
  instagram: "", // PENDENTE: o Doctoralia diz "acesse meu Instagram", mas não mostra o endereço
  instagramUsuario: "",
  doctoralia: "https://www.doctoralia.com.br/walkiria-fernandes/psicologo-sexologo/belo-horizonte",
  // PENDENTE: domínio (ela quer algo como sexologawalkiriafernandes.com.br, com W e K).
  siteUrl: "",
  foto: "/img/walkiria-capa.webp",
  fotoPequena: "/img/walkiria-capa-sm.webp",
  fotoSobre: "/img/walkiria-sobre.webp",
  fotoSobrePequena: "/img/walkiria-sobre-sm.webp",
  fotoOnline: "/img/walkiria-online.webp",
  fotoOnlinePequena: "/img/walkiria-online-sm.webp",
  fotoEspelho: "/img/walkiria-espelho.webp",
  fotoEspelhoPequena: "/img/walkiria-espelho-sm.webp",
  atende: "Atendimento online, Brasil e exterior",
};

export const mensagens = {
  geral: "Olá, Walkíria! Vim pelo seu site e gostaria de saber como funciona a primeira consulta.",
};

export type DesenhoNome =
  | "fios"
  | "chama"
  | "flor"
  | "aneis"
  | "dialogo"
  | "tela"
  | "espelho"
  | "folha"
  | "caminho";

export const menu = [
  { rotulo: "Sobre", para: "/#sobre" },
  { rotulo: "Temas", para: "/#temas" },
  { rotulo: "Atendimento", para: "/#atendimento" },
  { rotulo: "Dúvidas", para: "/#duvidas" },
  { rotulo: "Contato", para: "/#contato" },
];

export const capa = {
  chapeu: "Psicóloga · Sexóloga · Terapeuta de casais",
  titulo: ["Quando o desejo se cala,", "vale escutar o que ele diz."],
  texto:
    "Terapia sexual e terapia de casal, com atendimento online para o Brasil e o exterior. Escuta de quem acompanha pessoas e casais há mais de 40 anos, sem pressa, sem julgamento e com sigilo.",
  selo: "Psicóloga e sexóloga · CRP 04/5894 · ",
  cartoes: [
    { palavra: "Desejo", linha: "baixo desejo e libido" },
    { palavra: "Casal", linha: "intimidade e vínculo" },
    { palavra: "Prazer", linha: "orgasmo, dor e desempenho" },
  ],
};

export const espelho = {
  chapeu: "Talvez você se reconheça",
  titulo: ["Quando algo ", "mudou entre vocês"],
  frases: [
    "Sinto que o desejo sumiu e não sei explicar por quê.",
    "Evito o toque para não precisar dizer não.",
    "A relação virou rotina, e o silêncio pesa mais que as palavras.",
    "O sexo virou motivo de cobrança, de culpa ou de briga.",
    "Eu gostaria de me sentir desejada de novo. E de desejar.",
  ],
  nota: "Reconhecer-se aqui não é diagnóstico. É um ponto de partida para uma conversa.",
};

export const manifesto =
  "Desejo não é obrigação nem defeito: é uma linguagem. Quando ele se cala, algo está tentando ser dito. A terapia é o lugar de escutar, com calma, sem julgamento e no seu ritmo.";

export const sobre = {
  chapeu: "Quem vai te escutar",
  titulo: ["Mais de quatro décadas ", "ao lado de pessoas e casais"],
  paragrafos: [
    "Sou Walkíria Fernandes, psicóloga e sexóloga, com formação em terapia de casal. Atendo mulheres, homens e casais que enfrentam dificuldades ligadas à sexualidade, à intimidade e ao relacionamento.",
    "Meu trabalho parte da Terapia Cognitivo-Comportamental (TCC): entender os pensamentos, as emoções e os comportamentos que mantêm o problema e, em conjunto, construir caminhos mais leves para viver a sexualidade e a relação.",
    "Cada história é única. Meu papel é oferecer um espaço seguro, acolhedor e sem julgamentos, onde falar de sexo seja possível.",
  ],
  dados: [
    { rotulo: "Registro", valor: "CRP 04/5894" },
    { rotulo: "Atuação", valor: "Mais de 40 anos" },
    { rotulo: "Abordagem", valor: "Terapia Cognitivo-Comportamental" },
    { rotulo: "Atendimento", valor: "Adultos e casais, online (Brasil e exterior)" },
  ],
  frases: ["Sem pressa", "Sem julgamento", "Sigilo profissional", "Escuta de verdade", "Desejo e intimidade", "No seu ritmo"],
  linkDoctoralia: "Ver o perfil no Doctoralia",
};

export type Tema = {
  slug: string;
  nome: string;
  desenho: DesenhoNome;
  chamada: string;
  descricao: string;
  intro: string;
  sinais: string[];
  comoAjuda: string[];
  mensagem: string;
};

export const temas: Tema[] = [
  {
    slug: "baixo-desejo-feminino",
    nome: "Baixo desejo feminino",
    desenho: "chama",
    chamada: "Quando a vontade some e fica a culpa, a distância ou o medo de ser cobrada.",
    descricao:
      "Terapia online para baixo desejo sexual feminino, com a psicóloga e sexóloga Walkíria Fernandes (CRP 04/5894): escuta, TCC e um ritmo respeitoso.",
    intro:
      "O desejo oscila ao longo da vida, e isso é normal. Ele passa a pedir atenção quando some por muito tempo e começa a causar sofrimento, culpa ou afastamento no relacionamento.",
    sinais: [
      "Faz tempo que você quase não sente vontade de sexo, ou só sente por obrigação.",
      "Você evita o toque, o beijo ou o convite para não precisar dizer não.",
      "Sente culpa, vergonha ou medo de que o parceiro ou a parceira se afaste.",
      "O sexo se tornou uma tarefa, ou uma fonte de tensão no casal.",
      "Você sente que o corpo e a mente não estão no mesmo lugar na hora da intimidade.",
    ],
    comoAjuda: [
      "O baixo desejo raramente tem uma causa só. Pode envolver cansaço, rotina, fases da vida, dor, medicamentos, imagem corporal, histórias anteriores e o clima emocional da relação. Por isso, o primeiro passo é escutar a sua história com calma.",
      "Na terapia, entendemos os pensamentos e as expectativas que cercam o sexo, trabalhamos a relação com o próprio corpo e construímos, no seu ritmo, formas de reaproximar desejo, prazer e afeto.",
      "Quando for útil, a conversa inclui o parceiro ou a parceira. E, se houver fatores de saúde envolvidos, a psicóloga orienta a buscar também o cuidado médico.",
    ],
    mensagem: "Olá, Walkíria! Vim pelo seu site e gostaria de conversar sobre a queda do desejo sexual.",
  },
  {
    slug: "terapia-de-casal",
    nome: "Terapia de casal",
    desenho: "aneis",
    chamada: "Conflitos que se repetem, distância emocional e perda de intimidade.",
    descricao:
      "Terapia de casal online com a psicóloga e sexóloga Walkíria Fernandes (CRP 04/5894): comunicação, intimidade e vida sexual, com abordagem cognitivo-comportamental.",
    intro:
      "Todo casal passa por fases difíceis. A terapia ajuda quando as mesmas brigas se repetem, quando o diálogo travou ou quando a distância entre vocês parece maior a cada mês.",
    sinais: [
      "As discussões giram sempre em torno dos mesmos assuntos e não chegam a lugar nenhum.",
      "Vocês convivem, mas sentem que já não conversam de verdade.",
      "A vida sexual diminuiu, ou virou motivo de cobrança e silêncio.",
      "Um dos dois sente que cuida mais do que é cuidado.",
      "Após uma crise, como uma traição ou uma mudança de vida, a confiança ficou abalada.",
    ],
    comoAjuda: [
      "A terapia de casal não procura culpados. Ela mapeia os padrões que se repetem entre vocês, os pensamentos e as expectativas que alimentam o conflito e as formas de comunicação que aproximam ou afastam.",
      "Nas sessões, vocês praticam maneiras mais claras de pedir, de ouvir e de lidar com a discordância. Quando a intimidade e o sexo fazem parte da queixa, eles entram na conversa com cuidado e sem constrangimento.",
      "Os atendimentos são online, e cada pessoa pode participar do lugar onde estiver. O objetivo é que vocês decidam, com mais clareza, o que querem para a relação.",
    ],
    mensagem: "Olá, Walkíria! Vim pelo seu site e gostaria de conversar sobre terapia de casal.",
  },
  {
    slug: "dificuldades-sexuais-masculinas",
    nome: "Dificuldades sexuais masculinas",
    desenho: "folha",
    chamada: "Ansiedade de desempenho, ejaculação precoce e dificuldade de ereção.",
    descricao:
      "Terapia online para ansiedade de desempenho, ejaculação precoce e dificuldades de ereção de origem emocional, com a psicóloga e sexóloga Walkíria Fernandes (CRP 04/5894).",
    intro:
      "Muitos homens carregam em silêncio o medo de falhar na cama. Quando a preocupação com o desempenho entra em cena, ela costuma alimentar o próprio problema. Falar sobre isso já é um grande passo.",
    sinais: [
      "Você se preocupa tanto em manter a ereção que acaba perdendo o prazer.",
      "A ejaculação acontece antes do que você e a parceria gostariam.",
      "O problema aparece com a parceira ou parceiro, mas não sozinho.",
      "Você começou a evitar o sexo por medo de falhar de novo.",
      "A dificuldade abalou a autoestima e o clima do relacionamento.",
    ],
    comoAjuda: [
      "Muitas dificuldades sexuais masculinas têm um componente emocional importante, como ansiedade, pressão por desempenho e medo de frustrar a parceria. Na terapia, entendemos esse ciclo e treinamos novas formas de lidar com ele.",
      "O trabalho combina compreensão dos pensamentos que geram tensão, exercícios práticos orientados e, quando faz sentido, a participação da parceria.",
      "Alterações de ereção também podem ter causas físicas. Por isso, a psicóloga recomenda uma avaliação médica sempre que necessário, em paralelo à terapia.",
    ],
    mensagem: "Olá, Walkíria! Vim pelo seu site e gostaria de conversar sobre uma dificuldade sexual masculina.",
  },
  {
    slug: "dor-e-orgasmo",
    nome: "Dor, vaginismo e orgasmo",
    desenho: "flor",
    chamada: "Dor na penetração, medo do sexo e dificuldade de chegar ao orgasmo.",
    descricao:
      "Terapia online para vaginismo, dor na relação sexual e dificuldade de orgasmo, com a psicóloga e sexóloga Walkíria Fernandes (CRP 04/5894).",
    intro:
      "Dor na relação, medo da penetração e dificuldade de sentir prazer são queixas mais comuns do que se imagina, e merecem cuidado sem pressa e sem vergonha.",
    sinais: [
      "A penetração causa dor, ardor ou aperto involuntário, ou parece impossível.",
      "Você sente medo antecipado do sexo e tensão no corpo todo.",
      "Chegar ao orgasmo é difícil, ou nunca aconteceu.",
      "Você finge para não preocupar ou desapontar a parceria.",
      "Você ainda não falou sobre isso com ninguém.",
    ],
    comoAjuda: [
      "Dor e bloqueios na vida sexual podem ter causas físicas, emocionais ou uma mistura das duas. Por isso, o cuidado costuma incluir uma conversa sobre a sua história e, quando necessário, o acompanhamento médico, em especial de ginecologia.",
      "Na terapia, trabalhamos o medo e a tensão, o conhecimento sobre o próprio corpo e a comunicação com a parceria. Tudo acontece em passos pequenos, no seu tempo e com a sua permissão.",
      "Você não precisa descrever nada que não queira. A condução é cuidadosa e a decisão sobre o ritmo é sempre sua.",
    ],
    mensagem: "Olá, Walkíria! Vim pelo seu site e gostaria de conversar sobre dor na relação ou dificuldade com o orgasmo.",
  },
];

export const outrosTemas = [
  "Compulsão sexual",
  "Ejaculação retardada",
  "Relacionamentos abusivos",
  "Baixa autoestima",
  "Ansiedade e depressão ligadas ao relacionamento",
];

export const atendimento = {
  chapeu: "Como funciona",
  titulo: ["Do primeiro contato ", "ao seu ritmo"],
  texto:
    "Um passo de cada vez, sem exposição desnecessária. Você decide o que contar e quando.",
  passos: [
    {
      nome: "Uma conversa pelo WhatsApp",
      texto: "Você conta, em poucas palavras, o que a trouxe até aqui. Tiramos dúvidas sobre horários e funcionamento.",
      desenho: "dialogo" as DesenhoNome,
    },
    {
      nome: "A primeira consulta",
      texto:
        "Online, pelo Google Meet. É o momento de conversarmos sobre o que está acontecendo com você, para que eu possa identificar os fatores que dão origem e os que mantêm a situação que você está trazendo. Depois dessa identificação, explico como será o seu processo terapêutico, os valores e as formas de pagamento, caso você deseje ter o meu acompanhamento.",
      desenho: "tela" as DesenhoNome,
    },
    {
      nome: "O plano, no seu ritmo",
      texto:
        "Quando houver necessidade, será solicitada a participação do parceiro ou da parceira, e haverá a indicação de outros profissionais de saúde, caso seja preciso avaliar fatores físicos.",
      desenho: "caminho" as DesenhoNome,
    },
  ],
  nota: "Atendimento online para o Brasil e o exterior, de onde você estiver. O valor da primeira consulta é combinado pelo WhatsApp.",
};

export const faq = [
  {
    p: "O atendimento é presencial ou online?",
    r: "O atendimento é online, pelo Google Meet, e não há consultas presenciais. Atendo pessoas e casais de qualquer lugar do Brasil e do exterior. Basta um local reservado e uma boa conexão de internet.",
  },
  {
    p: "Preciso levar o meu parceiro ou parceira?",
    r: "Não é obrigatório. Muitas pessoas começam sozinhas, e a participação da parceria entra quando for útil e todos estiverem de acordo. A terapia de casal, claro, é feita em conjunto.",
  },
  {
    p: "Tenho vergonha de falar sobre sexo. Isso é normal?",
    r: "É muito comum. Você conta apenas o que se sentir à vontade para contar, no seu ritmo. A psicóloga conduz a conversa com cuidado, sem julgamento e sem expor você.",
  },
  {
    p: "Como funciona a primeira consulta?",
    r: "É uma conversa de escuta e de avaliação: entender o que traz você aqui, há quanto tempo, o que já foi tentado e o que você espera. Ao final, conversamos sobre os próximos passos.",
  },
  {
    p: "Quanto tempo dura a terapia?",
    r: "Depende de cada história e de cada objetivo, então não há prazo fixo. Durante o processo, vamos conversando sobre o andamento e ajustando o caminho junto com você.",
  },
  {
    p: "Quanto custa?",
    r: "O valor da primeira consulta é combinado pelo WhatsApp. Trabalho com pacotes de sessões, e isso será explicado na primeira consulta, de avaliação.",
  },
  {
    p: "O que eu conto aqui fica em sigilo?",
    r: "Sim. O sigilo é uma obrigação do Código de Ética Profissional do Psicólogo. Tudo o que for conversado em atendimento é confidencial.",
  },
];

export const contato = {
  chapeu: "Vamos conversar",
  titulo: ["O primeiro passo é ", "uma conversa"],
  texto:
    "Marque o que mais combina com o seu momento e abra a conversa no WhatsApp com a mensagem já pronta. Você pode editar tudo antes de enviar.",
  aviso:
    "Ao tocar no botão, o WhatsApp abre no seu aparelho. Este site não guarda o que você marca ou escreve.",
};

export const conversa = {
  pergunta1: "O que mais combina com o seu momento?",
  dica1: "Pode marcar mais de um.",
  opcoes: [
    "Queda do desejo",
    "Terapia de casal",
    "Dificuldade sexual masculina",
    "Dor ou dificuldade de orgasmo",
    "Ainda não sei explicar",
  ],
  pergunta2: "Qual período costuma ser melhor para você?",
  periodos: ["Manhã", "Tarde", "Noite", "Ainda não sei"],
};

export const abertura = { linha: "Psicóloga · Sexóloga · Terapeuta de casais" };

export const aviso =
  "Este site tem caráter informativo e não substitui consulta ou avaliação profissional. Em caso de violência, ligue 180 (Central de Atendimento à Mulher) ou 190. Em sofrimento emocional intenso, o CVV atende 24 horas pelo 188.";
