export const siteConfig = {
  name: "A.M.D Diesel",
  legalName: "A.M.D Diesel — Mecânica Diesel Móvel",
  tagline: "Força e confiança onde o trabalho acontece.",
  description: "Mecânica diesel móvel em Curitiba e região. Manutenção de caminhões e máquinas pesadas diretamente no local do cliente. Solicite seu orçamento.",
  canonicalUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5541999579498",
  whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY ?? "(41) 99957-9498",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  regions: ["Curitiba", "Pinhais", "Piraquara", "São José dos Pinhais", "Araucária", "Colombo", "Fazenda Rio Grande", "Campo Largo", "Cidade Industrial de Curitiba (CIC)", "Sítio Cercado"],
  services: [
    { title: "Mecânica diesel móvel", text: "Atendimento mecânico no local onde o seu equipamento está.", icon: "truck" },
    { title: "Manutenção de caminhões", text: "Cuidados e reparos para manter sua operação em movimento.", icon: "truck" },
    { title: "Máquinas pesadas", text: "Suporte mecânico para equipamentos de trabalho pesado.", icon: "construction" },
    { title: "Diagnóstico de falhas", text: "Identificação de problemas para orientar a solução adequada.", icon: "scan" },
    { title: "Preventiva e corretiva", text: "Manutenção planejada e reparos conforme a necessidade.", icon: "settings" },
    { title: "Motores diesel", text: "Serviços de reparação e manutenção de motores diesel.", icon: "gauge" },
    { title: "Mecânica de escavadeiras", text: "Atendimento mecânico para escavadeiras e equipamentos.", icon: "shovel" },
    { title: "Atendimento no local", text: "Mais praticidade: a equipe vai até o cliente.", icon: "map-pin" }
  ]
} as const;
export function whatsappLink(message = "Olá! Gostaria de solicitar um orçamento para atendimento mecânico diesel.") {
  return siteConfig.whatsapp ? `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}` : "#contato";
}