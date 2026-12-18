import { getLocale } from "next-intl/server";
import { ArrowUpRight, Clapperboard, Scissors, Megaphone, Film } from "lucide-react";
import { CONTACT } from "@/shared/config/contact";
import Gallery from "./Gallery";
import clips from "./clips.json";

export async function generateMetadata() {
  const en = (await getLocale()) === "en";
  const title = en ? "Video editing | ByteFlow" : "Edição de vídeo | ByteFlow";
  const description = en ? "Explore edits for Reels, ads and sales videos. Request a quote." : "Veja trabalhos da ByteFlow para redes sociais e peça um orçamento para Reels, anúncios ou vídeos de vendas.";
  const path = "/edicao-de-video";
  const canonical = en ? "/en" + path : path;
  return { title, description, alternates: { canonical, languages: { "pt-BR": path, en: "/en" + path } },
    openGraph: { title, description, url: canonical, images: [clips[0].poster] } };
}

export default async function VideoPage() {
  const en = (await getLocale()) === "en";
  const subject = en ? "Video editing quote" : "Orçamento de edição de vídeo";
  const brief = en ? "Hi ByteFlow team! Here is my project.\nPlatform: \nNumber of videos: \nLength: \nDeadline: \nReference: " : "Oi, pessoal da ByteFlow! Queria um orçamento para este projeto.\nOnde vou publicar: \nQuantidade de vídeos: \nDuração: \nPrazo: \nReferência: ";
  const href = "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(brief);
  const cta = <a href={href} className="inline-flex items-center justify-center gap-3 rounded-full bg-primary px-6 py-4 font-semibold text-ink transition hover:bg-accent">
    {en ? "Request a quote" : "Pedir orçamento"} <ArrowUpRight size={20} />
  </a>;
  const icons = [Scissors, Megaphone, Film];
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
      <section className="bg-ink px-5 pt-8 pb-12 text-white md:px-12 md:pt-12 md:pb-20" style={{backgroundImage: "radial-gradient(ellipse at 75% 65%, #07524e, transparent 65%)"}}>
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-primary">
            <Clapperboard size={20} className="shrink-0" />
            <span>{en ? "Video editors" : "Editores de vídeo"} / Gustavo Rodrigues {en ? "and" : "e"} Edson Luis</span>
          </div>
          <div className="mb-7 grid items-end gap-5 md:grid-cols-[1.6fr_1fr] md:gap-10">
            <h1 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] font-semibold leading-[1.02] tracking-[-0.055em]">
              {en ? "Your story," : "Sua história,"}<br/>
              <span className="text-primary">{en ? "cut to the beat." : "no ritmo certo."}</span>
            </h1>
            <div className="max-w-sm md:justify-self-end">
              <p className="mb-4 text-base leading-relaxed text-white/80">{en ? "From raw footage to ready-to-post Reels, ads and sales videos with captions, music and motion graphics." : "Transformamos suas gravações em Reels, anúncios e vídeos de vendas com legendas, trilha e animações."}</p>
              {cta}
            </div>
          </div>
          <Gallery en={en} />
          <p className="mt-3 text-sm text-white/70 md:hidden">{en ? "Swipe to see more edits →" : "Deslize para ver mais edições →"}</p>
        </div>
      </section>
      <section className="mx-auto max-w-[1296px] px-5 py-16 md:px-12 md:py-24">
        <h2 className="font-display text-4xl font-semibold tracking-tight text-ink">{en ? "What are you making?" : "O que você quer publicar?"}</h2>
        <div className="my-10 grid gap-8 md:grid-cols-3">
          {services.map(([name, detail], i) => (
            <article key={name} className="rounded-card bg-surface-2 p-7">
              <div className="mb-6 flex items-center justify-between text-primary-dark">
                {icons.map((Icon, j) => i === j && <Icon key={j} size={30} />)}
                <span className="font-mono text-sm">/ 0{i+1}</span>
              </div>
              <h3 className="my-3 text-2xl font-semibold text-ink">{name}</h3>
              <p className="leading-relaxed text-ink/75">{detail}</p>
            </article>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-card bg-ink p-8 md:p-12">
          <div><h2 className="mb-3 font-display text-3xl font-semibold text-white">{en ? "Have footage ready?" : "Já tem o material gravado?"}</h2>
          <p className="max-w-xl text-base text-white/80">{en ? "Send the number of videos, length and deadline. A reference helps us understand your style." : "Conte quantos vídeos precisa, a duração e o prazo. Se tiver uma referência de estilo, mande também."}</p></div>
          {cta}
        </div>
      </section>
    </main>
  );
}

