const WHATSAPP_MESSAGE =
  "Olá! Encontrei o Guincho SID BR pelo site e preciso de informações sobre transporte de veículos.";

export const COMPANY = {
  name: "Guincho SID BR",
  phoneDisplay: "(47) 99918-7946",
  phoneHref: "tel:+5547999187946",
  whatsappHref: `https://wa.me/5547999187946?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  address: "R. Portugal, 151 - Profipo, Joinville - SC, 89233-140",
  addressShort: "R. Portugal, 151 • Profipo, Joinville - SC • 89233-140",
  region: "Joinville - SC",
  service: "Transporte de veículos",
  googleMapsUrl:
    "https://www.google.com/maps/place/Guincho+SID+BR/@-26.370983,-48.855174,17z/data=!3m1!4b1!4m6!3m5!1s0x94deb7cda35491d9:0x87b910c4834cfdbd!8m2!3d-26.370983!4d-48.855174!16s%2Fg%2F11hf3dd5z0?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
} as const;

export const NAV_ITEMS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre Nós", href: "#sobre" },
  { label: "Como pedir", href: "#como-pedir" },
  { label: "Avaliações", href: "#avaliacoes" },
  { label: "Contato", href: "#contato" },
] as const;

export const REVIEWS = [
  {
    author: "Dustyn Jhonny Hoffmann",
    text: "Em um dia próximo ao final de ano, após 6 ligações para guincheiros da região darem como fora da área, indisponível e não me atenderem, e uma recusa de socorro, o SID rapidamente se posicionou para me socorrer. Agradecimento ao sr. SID pela disponibilidade de prestar o que um guincheiro faz de melhor: socorrer.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Como entro em contato com o Guincho SID BR?",
    answer:
      "Ligue para (47) 99918-7946 ou envie uma mensagem pelo WhatsApp para consultar o atendimento.",
  },
  {
    question: "Qual serviço o Guincho SID BR oferece?",
    answer: "O perfil informa o serviço de transporte de veículos.",
  },
  {
    question: "Onde fica o Guincho SID BR?",
    answer: "Na R. Portugal, 151, no bairro Profipo, em Joinville - SC.",
  },
];
