import { getLocale } from "next-intl/server";
import { ArrowUpRight, Clapperboard } from "lucide-react";
import { CONTACT } from "@/shared/config/contact";
import Gallery from "./Gallery";
import clips from "./clips.json";

export async function generateMetadata() {
  const en = (await getLocale()) === "en";
  const title = en ? "Video editing by Edson Luis | ByteFlow" : "Edição de vídeo com Edson Luis | ByteFlow";
  const description = en ? "Explore edits for Reels, ads and sales videos. Request a quote." : "Veja trabalhos de Edson Luis para redes sociais e peça um orçamento para Reels, anúncios ou vídeos de vendas.";
  const path = "/edicao-de-video";
  const canonical = en ? "/en" + path : path;
  return { title, description, alternates: { canonical, languages: { "pt-BR": path, en: "/en" + path } },
    openGraph: { title, description, url: canonical, images: [clips[0].poster] } };
}

export default async function VideoPage() {
  const en = (await getLocale()) === "en";
  const subject = en ? "Video editing quote" : "Orçamento de edição de vídeo";
  const brief = en ? "Hi Edson! Here is my project.\nPlatform: \nNumber of videos: \nLength: \nDeadline: \nReference: " : "Oi, Edson! Queria um orçamento para este projeto.\nOnde vou publicar: \nQuantidade de vídeos: \nDuração: \nPrazo: \nReferência: ";
  const href = "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(brief);
  const cta = <a href={href} className="inline-flex items-center justify-center gap-3 rounded-full bg-primary px-6 py-4 font-semibold text-ink transition hover:bg-accent">
    {en ? "Request a quote" : "Pedir orçamento"} <ArrowUpRight size={20} />
  </a>;
  const services = en ? [
    ["Reels & Shorts", "Turn a recording into short clips with clear captions and a strong opening."],
    ["Video ads", "Test different opening shots and calls to action with the same footage."],
    ["Sales videos", "Connect the pitch, demo and testimonials with motion graphics and sound."]
  ] : [
    ["Reels e Shorts", "De uma gravação longa, selecionamos os trechos que funcionam sozinhos e editamos com legendas e ritmo de conversa."],
    ["Anúncios", "Criamos variações de abertura e chamada para ação para você testar na campanha com o mesmo material."],
    ["Vídeos de vendas", "Conectamos apresentação, demonstração e depoimentos com trilha e elementos gráficos que destacam a oferta."]
  ];
  return (
    <main>
      <section className="bg-ink px-5 py-12 text-white md:px-12 md:py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-primary">
            <Clapperboard size={20}/> {en ? "Video editing" : "Edição de vídeo"} / Edson Luis
          </div>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-7">
            <h1 className="font-display text-[clamp(2.6rem,6.3vw,5.8rem)] font-semibold leading-[1.02] tracking-[-0.055em]">
              {en ? "Your footage." : "Sua gravação."}<br/>
              <span className="text-primary">{en ? "The right cut." : "O corte certo."}</span>
            </h1>
            <div className="max-w-sm">
              <p className="mb-5 text-lg leading-relaxed text-white/80">{en ? "Video editing for creators, brands and agencies. Watch four cuts from Edson’s portfolio below." : "Edição para criadores, marcas e agências. Dê o play e conheça quatro trabalhos do Edson."}</p>
              {cta}
            </div>
          </div>
          <Gallery en={en} />
        </div>
      </section>
      <section className="mx-auto max-w-[1296px] px-5 py-16 md:px-12 md:py-24">
        <h2 className="font-display text-4xl font-semibold tracking-tight text-ink">{en ? "What are you making?" : "O que você quer publicar?"}</h2>
        <div className="my-10 grid gap-8 md:grid-cols-3">
          {services.map(([name, detail], i) => (
            <article key={name} className="border-t border-ink/20 pt-5">
              <span className="font-mono text-sm text-primary-dark">/ 0{i+1}</span>
              <h3 className="my-3 text-2xl font-semibold text-ink">{name}</h3>
              <p className="leading-relaxed text-ink/75">{detail}</p>
            </article>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-card bg-surface-2 p-7">
          <p className="max-w-xl text-lg text-ink">{en ? "Send the number of videos, length and deadline. A reference helps us understand your style." : "Conte quantos vídeos precisa, a duração e o prazo. Se tiver uma referência de estilo, mande também."}</p>
          {cta}
        </div>
      </section>
    </main>
  );
}
