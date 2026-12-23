import { CONTACT } from "@/shared/config/contact";
import { studio } from "./studio";
import clips from "./clips.json";

export function landing(locale: string, agency: boolean) {
  const english = locale === "en";
  const { html, data } = studio(english, agency, clips, CONTACT.email);
  const phone = (process.env.BYTEFLOW_WHATSAPP ?? "5587999170852").replace(/\D/g, "");
  const config = JSON.stringify({
    ...data,
    phone: phone && /^\d{10,15}$/.test(phone) ? phone : null,
  }).replaceAll("<", "\\u003c");
  const path = "/edicao-de-video" + (agency ? "/agencias" : "");
  const base = "https://byteflow-fe.vercel.app";
  const url = base + (english ? "/en" : "") + path;
  const title = english
    ? agency
      ? "Video editing for agencies"
      : "Podcast editing for Reels and Shorts"
    : agency
      ? "Edição de vídeo para agências"
      : "Cortes de podcast para Reels e Shorts";
  return new Response(
    `<!doctype html><html lang="${english ? "en" : "pt-BR"}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | ByteFlow</title>
<meta name="description" content="${english ? "Explore ByteFlow video edits, choose a style and request a quote." : "Conheça as edições da ByteFlow, escolha um estilo e peça seu orçamento."}">
<link rel="canonical" href="${url}"><link rel="alternate" hreflang="en" href="${base}/en${path}"><link rel="alternate" hreflang="pt-BR" href="${base}${path}">
<meta property="og:title" content="${title} | ByteFlow"><meta property="og:image" content="${base}/studio/ethan.jpg">
<link rel="icon" href="/brand/byteflow-symbol.svg"><link rel="stylesheet" href="/studio/studio.css?v=2">
<link rel="preload" as="image" href="/studio/ethan.jpg">
</head><body><main>${html}</main><dialog id="modal"></dialog><script type="application/json" id="config">${config}</script><script src="/studio/player.js?v=2"></script></body></html>`,
    { headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
}

