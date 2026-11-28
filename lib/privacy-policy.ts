// Legal name and registered address as in the advc.pt registration (DNS.pt) and the NIF record.
export const CONTROLLER = {
  name: "Igreja Evangélica Assembleia de Deus em Vila Chã",
  nif: "592 005 208",
  address: "Rua do Facho, n.º 141, 4485-717 Vila Chã, Vila do Conde",
  email: "geral@advc.pt",
};

// TODO(#67, confirm before publishing): the retention periods below are proposals; check
// Vercel's real log retention and the transfer mechanism it relies on (SCCs / EU-US DPF),
// and have the text reviewed (cookie-law position under Lei 41/2004 included).
export const POLICY_UPDATED = "2026-11-28";

type Block = { title: string; paragraphs?: string[]; items?: string[] };

// Kept as plain data so it maps onto a Sanity schema (and an EN version) later.
export const POLICY_INTRO =
  "Aqui explicamos, de forma simples, que dados pessoais tratamos quando visita este site, porquê, durante quanto tempo e como pode exercer os seus direitos.";

export const POLICY_SECTIONS: Block[] = [
  {
    title: "Quem é o responsável pelo tratamento",
    paragraphs: [
      `${CONTROLLER.name}, NIF ${CONTROLLER.nif}, com sede em ${CONTROLLER.address}. Para qualquer questão sobre dados pessoais, contacte ${CONTROLLER.email}.`,
    ],
  },
  {
    title: "Que dados tratamos e porquê",
    items: [
      "Registos do servidor (endereço IP, página visitada, data e hora, browser): para garantir a segurança e o funcionamento do site. Fundamento: interesse legítimo.",
      "Estatísticas de visitas, anónimas e sem cookies: para perceber que conteúdos são úteis e melhorá-los. Fundamento: interesse legítimo.",
      "Mensagens que nos envie voluntariamente por email ou WhatsApp: para lhe respondermos. Fundamento: o seu consentimento, dado ao contactar-nos.",
    ],
  },
  {
    title: "Cookies",
    paragraphs: [
      "Este site não usa cookies de rastreio nem de publicidade. Por isso não mostramos um aviso de cookies.",
    ],
  },
  {
    title: "Com quem partilhamos os dados",
    items: [
      "Vercel Inc., que aloja o site e mede as visitas, na qualidade de subcontratante.",
      "WhatsApp (Meta), apenas se escolher contactar-nos por essa via; aplica-se a política de privacidade deles.",
      "As ligações para Instagram, Facebook e YouTube levam-no a sites de terceiros, com políticas próprias.",
    ],
  },
  {
    title: "Transferências para fora da União Europeia",
    paragraphs: [
      "A Vercel Inc. está sediada nos Estados Unidos, pelo que os registos do servidor podem ser tratados fora da União Europeia. Essa transferência assenta em garantias previstas no RGPD, como as cláusulas contratuais-tipo aprovadas pela Comissão Europeia.",
    ],
  },
  {
    title: "Durante quanto tempo guardamos os dados",
    items: [
      "Registos do servidor: até 30 dias.",
      "Estatísticas de visitas: são agregadas e anónimas, não identificam ninguém.",
      "Mensagens por email ou WhatsApp: até 12 meses após o último contacto, ou até pedir o apagamento.",
    ],
  },
  {
    title: "Segurança",
    paragraphs: [
      "O site é servido por HTTPS e não recolhemos dados além dos descritos aqui. Só as pessoas da equipa que precisam de responder às suas mensagens têm acesso a elas.",
    ],
  },
  {
    title: "Os seus direitos",
    paragraphs: [
      `Pode pedir o acesso, a retificação ou o apagamento dos seus dados, limitar ou opor-se ao tratamento e retirar o consentimento a qualquer momento, escrevendo para ${CONTROLLER.email}. Tem também o direito de apresentar reclamação à Comissão Nacional de Proteção de Dados (cnpd.pt).`,
    ],
  },
  {
    title: "Alterações a esta política",
    paragraphs: [
      "Podemos atualizar esta política, por exemplo quando o site passar a ter novas funcionalidades. A data da última atualização está sempre no topo desta página.",
    ],
  },
];
