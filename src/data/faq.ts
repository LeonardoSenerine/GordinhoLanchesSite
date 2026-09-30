import { siteConfig } from "@/config/site";
import { formatHour } from "@/lib/hours";

/**
 * Perguntas frequentes — respondem ao que as pessoas digitam no Google
 * ("gordinho lanches que horas abre", "tem delivery", "onde fica"...).
 * As respostas vêm do siteConfig, então acompanham qualquer mudança de horário/endereço.
 * Usadas na seção FAQ e no JSON-LD FAQPage (texto puro, sem HTML).
 */
export interface Faq {
  question: string;
  answer: string;
}

const { hours, delivery, contact, address, foundedYear } = siteConfig;
const [domQua, qui, sexSab] = hours;
const h = formatHour;

export const faqs: Faq[] = [
  {
    question: "Que horas o Gordinho Lanches abre?",
    answer: `Todas as noites a partir das ${h(domQua.opens)}. De domingo a quarta ficamos abertos até a ${h(domQua.closes)}, na quinta até as ${h(qui.closes)} e na sexta e no sábado até as ${h(sexSab.closes)} da manhã.`,
  },
  {
    question: "Vocês fazem delivery?",
    answer: `Sim! Entregamos todos os dias, das ${h(delivery.opens)} à meia-noite, pelo WhatsApp ${contact.phone} e pelo iFood.`,
  },
  {
    question: "Como faço um pedido?",
    answer: `Pelo WhatsApp ${contact.phone}, pelo iFood ou direto no salão. Na sexta e no sábado, depois da meia-noite, o pedido é feito no balcão — e o salão continua aberto.`,
  },
  {
    question: "Onde fica o Gordinho Lanches?",
    answer: `No ${address.complement}: ${address.street}, ${address.neighborhood}, ${address.city}/${address.state}, CEP ${address.zip}.`,
  },
  {
    question: "Tem estacionamento?",
    answer: "Sim, tem estacionamento na porta.",
  },
  {
    question: "Tem espaço para crianças?",
    answer: "Tem! O salão tem um playground, então a criançada brinca enquanto a família come sem pressa.",
  },
  {
    question: "Vocês têm cachorro-quente?",
    answer: "Temos — e é um dos clássicos da casa, tão tradicional quanto os nossos lanches.",
  },
  {
    question: "Onde vejo o cardápio?",
    answer: `O nosso cardápio muda, por isso ele não fica no site. Chame no WhatsApp ${contact.phone} que a gente conta o que tem hoje.`,
  },
  {
    question: "Desde quando o Gordinho existe?",
    answer: `Desde ${foundedYear}. Começamos com uma kombi e um carrinho no canteiro central de acesso à CECAP, em Itatiba — e fomos crescendo aos poucos até o salão de hoje.`,
  },
];
