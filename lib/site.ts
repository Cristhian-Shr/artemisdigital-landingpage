// Configurações da Artemis Digital usadas em toda a página.
// Altere aqui e a mudança vale para todos os botões e links.

export const site = {
  name: "Artemis Digital",
  slogan: "Estratégia, tecnologia e inteligência para sua empresa crescer.",
  owner: "Cristhian Schröer",
  instagram: "https://www.instagram.com/somosartemisdigital/",
  whatsappNumber: "5551999038481",
  whatsappDisplay: "(51) 99903-8481",
  whatsappMessage:
    "Olá, Cristhian! Vim pelo site da Artemis Digital e quero conversar sobre o meu negócio.",
  // Endpoint do chat da MIA no n8n (workflow "MIA - Assistente Artemis Digital").
  miaWebhookUrl:
    "https://n8n-8rld.srv2017560.hstgr.cloud/webhook/7dc86afe-d06a-44f9-9bec-c57a05a5e1a9/chat",
};

export function whatsappLink(message: string = site.whatsappMessage): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
