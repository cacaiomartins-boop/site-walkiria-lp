import { clinic } from "../data/clinic";

// Monta o link do WhatsApp com a mensagem já escrita.
export function waUrl(mensagem: string) {
  return `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

// Avisa o Google Tag Manager (se existir) que alguém clicou no WhatsApp.
export function registrarWhats(origem: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer?.push({ event: "whatsapp_click", origem });
  window.dispatchEvent(new CustomEvent("whatsapp_click", { detail: { origem } }));
}
