export function studio(en, ag, clips, email) {
  let i = 0,
    names,
    types,
    price;
  const L = (p, e) => (en ? e : p),
    icons = {
      play: "M6 4L20 12L6 20Z",
      pause: "M8 5V19M16 5V19",
      arrow: "M4 12H20M13 5L20 12L13 19",
      back: "M20 12H4M11 5L4 12L11 19",
      up: "M5 19L19 5M6 5H19V18",
      mute: "M3 9H7L12 5V19L7 15H3ZM16 9L22 15M16 15L22 9",
      sound: "M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18",
      full: "M4 10V4H10M14 4H20V10M20 14V20H14M10 20H4V14",
      menu: "M3 8H21M3 16H21",
      close: "M5 5L19 19M19 5L5 19",
      wave: "M2 10V14M6 6V18M10 2V22M14 7V17M18 4V20M22 10V14",
    };
  function ic(k) {
    return (
      '<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path d="' +
      icons[k] +
      '" stroke="currentColor" fill="' +
      (k === "play" ? "currentColor" : "none") +
      '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    );
  }
  function round(k, label, fn, id = "") {
    return `<button id="${id}" class="round" aria-label="${label}" title="${label}" onclick="${fn}">${ic(k)}</button>`;
  }
  const logo =
      '<a class="logo" href="/"><img alt="" src="/brand/byteflow-symbol.svg">ByteFlow</a>',
    team = ["/team/gustavo.png", "/team/edson.webp"];

  function order(k, label, prime = true) {
    return `<button class="btn ${prime ? "prime" : ""}" onclick="request(${k})">${label} ${ic("up")}</button>`;
  }

  price = L("R$ 30", "$10");
  types = L(
    ["Primeiro corte", "Edição sob medida", "Parceria para agências"],
    ["First edit", "Custom editing", "Agency partnership"],
  );
  names = L(
    [
      "Podcast em inglês",
      "Podcast em estúdio",
      "Corte de entrevista",
      "Mercado imobiliário",
      "Conteúdo educativo",
    ],
    [
      "English podcast",
      "Studio podcast",
      "Interview clip",
      "Real estate",
      "Educational content",
    ],
  );
  const desc = L(
    [
      "Avatar de IA, edição ByteFlow. Legendas dinâmicas e animações.",
      "Close no rosto para destacar a fala e as reações.",
      "Palavras em destaque acompanham o ritmo da resposta.",
      "Imagens aéreas e legendas em espanhol situam o público.",
      "Fala direta com termos destacados nas legendas.",
    ],
    [
      "AI avatar, edited by ByteFlow. Kinetic captions and motion graphics.",
      "Close framing highlights reactions and speech.",
      "Text highlights follow the rhythm of the answer.",
      "Aerial shots and Spanish captions establish the setting.",
      "Direct-to-camera delivery with key words highlighted.",
    ],
  );
  const labels = L(
    ["Portfólio", "Processo", "Preços", "Equipe", "Dúvidas"],
    ["Work", "Process", "Pricing", "Team", "FAQ"],
  );
  const pilot = L("Pedir corte de R$ 30", "Try a $10 edit"),
    agency = L("Falar sobre volume", "Discuss volume"),
    quote = L("Pedir orçamento", "Request a quote");
  const html = `<div class="top" id="top"><header class="wrap">${logo}<nav>${["work", "agency", "prices", "team", "faq"].map((k, j) => '<a onclick="this.parentNode.classList.remove(\'open\')" href="#' + k + '">' + labels[j] + "</a>").join("")}</nav><div class="actions"><button class="lang" aria-label="${L("Switch to English", "Mudar para português")}" onclick="change(ag,!en)">${en ? "PT / <b>EN</b>" : "<b>PT</b> / EN"}</button>${order(ag ? 2 : 0, ag ? L("Consultar volume", "Check availability") : L("Pedir um corte", "Start an edit"))}<button class="menu" aria-label="Menu" onclick="document.querySelector('nav').classList.toggle('open')">${ic("menu")}</button></div></header>
<div class="hero wrap"><div><div class="tabs"><button aria-pressed="${!ag}" onclick="change(false)">${L("Criadores", "Creators")}</button><button aria-pressed="${ag}" onclick="change(true)">${L("Agências", "Agencies")}</button></div>
<h1>${ag ? L("Mais vídeos para<br><em>seus clientes.</em>", "Extra editors for<br><em>busy weeks.</em>") : L("Seu podcast em<br><em>Reels e Shorts.</em>", "Your podcast in<br><em>Reels & Shorts.</em>")}</h1>
<p>${ag ? L("A gente segue o estilo de cada marca. Envie uma referência e o volume mensal para combinarmos o primeiro vídeo.", "We match each client’s style. Share a reference and monthly volume for a first edit, timeline and quote.") : L("Você escolhe o trecho. A gente entrega um corte vertical de até 60 segundos com legendas simples.", "Pick a segment. Get a vertical edit up to 60 seconds with simple captions.")}</p>
<div class="actions">${ag ? order(2, L("Consultar disponibilidade", "Check availability")) : '<button class="btn prime" onclick="watch(i)">' + ic("play") + L("Ver um corte", "Watch clip") + "</button>"}
${ag ? '<a class="link" href="#work">' + L("Ver exemplos", "See work") + " ↓</a>" : order(0, pilot, false)}</div>
<div class="note">${ag ? L("Orçamento por volume · Contato direto com os editores", "Volume pricing · Direct access to editors") : L("Oferta de primeiro corte · Uma vez por cliente", "First edit offer · Once per client")}</div></div><div class="deck"><div class="stage"></div><button class="compare" onclick="watch(0)">${L("Antes e depois", "Before & after")} · ${L("Podcast com IA", "AI podcast")} ↗</button><div class="controls">${round("back", L("Anterior", "Previous"), "switchClip(-1)")}<div class="track"><div class="num" aria-live="polite"></div><div class="wave" aria-hidden="true">${Array.from({ length: 42 }, (_, x) => '<i style="height:' + (12 + Math.abs(Math.sin(x * 0.38) * Math.cos(x * 1.74)) * 87) + '%"></i>').join("")}</div></div>${round("arrow", L("Próximo", "Next"), "switchClip(1)")}</div></div></div></div>
<section class="wrap section" id="work"><div class="tag">${labels[0]}</div><h2>${L("Veja o ritmo de cada edição.", "See each edit in action.")}</h2><div class="gallery">${clips.map((c, j) => `<article><button aria-label="${names[j]}" class="tile" onclick="watch(${j})"><img src="${c.poster}" alt=""><span class="round">${ic("play")}</span><small>${j === 0 ? "EN" : j < 3 ? "PT" : "ES"} · 00:${[30, 13, 14, 56, 54][j]}</small></button><h3 class="caption">${names[j]}</h3><p>${desc[j]}</p><button class="link" onclick="request(ag?2:0,${j})">${L("Quero esse estilo", "Choose this style")} ↗</button></article>`).join("")}</div></section>
<section class="wrap agency split" id="agency"><div><div class="tag">${labels[1]}</div><h2>${ag ? L("Seu padrão de edição, em cada entrega.", "One workflow for every brand.") : L("Do trecho ao vídeo pronto.", "From timestamp to final cut.")}</h2><p>${L("Você fala diretamente com Gustavo e Edson e aprova a prévia antes de publicar.", "Talk directly to Gustavo and Edson and approve a preview before publishing.")}</p>${order(ag ? 2 : 0, ag ? agency : pilot)}</div><div class="steps">${[
    [
      ag
        ? L("Envie uma referência", "Share a reference")
        : L("Escolha o trecho", "Choose a segment"),
      ag
        ? L(
            "Indique o formato e quantos vídeos precisa por mês.",
            "Share formats and monthly volume.",
          )
        : L(
            "Indique o início e o fim ou peça um orçamento para seleção.",
            "Share timestamps or request a quote for selection.",
          ),
    ],
    [
      L("Confirme a entrega", "Confirm the scope"),
      L(
        "Combinamos preço, prazo e revisões antes de começar.",
        "Agree on price, timing and revisions before editing.",
      ),
    ],
    [
      L("Revise a prévia", "Review the draft"),
      L(
        "Marque ajustes como “00:08 — corrigir o nome do produto”. Após aprovação, enviamos o arquivo final.",
        "Flag changes such as “00:08 — correct the product name”. We send the final file after approval.",
      ),
    ],
  ]
    .map(([t, p], j) => `<div><b>0${j + 1}</b>${t}<p>${p}</p></div>`)
    .join("")}</div></section>
<section class="wrap section" id="prices"><div class="tag">${labels[2]}</div><h2>${L("Como quer começar?", "Where would you like to start?")}</h2><div class="plans ${ag ? "business" : ""}">${types.map((t, j) => `<article class="plan"><b>${t}</b><strong>${[price, L("Por projeto", "Per project"), L("Por volume", "By volume")][j]}</strong><p>${L(["Um vídeo vertical de até 60 segundos, com trecho escolhido por você e legendas simples. Uma vez por cliente.", "Seleção de trechos, animações, anúncios ou vídeos longos. O preço depende da complexidade.", "Produção recorrente para vários clientes. Definimos o fluxo de aprovação, os prazos e o volume mensal."], ["One vertical clip up to 60 seconds with basic captions. You supply the timestamps. Once per client.", "Highlight selection, motion graphics, ad variants or long-form editing. Pricing depends on scope.", "Recurring work across brands. We agree on timelines, monthly volume and approvals."])[j]}</p>${order(j, [pilot, quote, agency][j], !j)}</article>`).join("")}</div></section>
<section class="wrap section split" id="team"><div><div class="tag">${labels[3]}</div><h2>${L("Quem edita<br>seus vídeos", "Meet your editors")}</h2><p>${L("Somos Gustavo e Edson, dois editores no Brasil. Você fala diretamente com quem cuida do seu vídeo, da primeira referência à versão final.", "We’re Gustavo and Edson, two editors based in Brazil. You work directly with us from the first reference to the final cut.")}</p></div><div class="team">${team.map((src, j) => `<div><img  alt="" src="${src}"><h3>${j ? "Edson Luis" : "Gustavo Rodrigues"}</h3><p>${L("Editor de vídeo", "Video editor")}</p></div>`).join("")}</div></section>
<section class="wrap section split" id="faq"><div><div class="tag">FAQ</div><h2>${L("Dúvidas frequentes", "Common questions")}</h2>${order(ag ? 2 : 1, ag ? agency : quote)}</div><div>${(ag
    ? L(
        [
          [
            "Quem aprova cada vídeo?",
            "Sua agência revisa a prévia e reúne os comentários antes da entrega final.",
          ],
          [
            "Posso enviar materiais de várias marcas?",
            "Sim. Separe as referências por cliente e informe a quantidade de vídeos de cada um.",
          ],
          [
            "Os arquivos editáveis estão incluídos?",
            "Informe essa necessidade no orçamento para combinarmos os formatos e as condições.",
          ],
          [
            "Como tratamos material confidencial?",
            "Combine os termos de acesso e confidencialidade antes de compartilhar arquivos.",
          ],
        ],
        [
          [
            "Who approves each edit?",
            "Your agency reviews the draft and gathers feedback.",
          ],
          [
            "Can we work with multiple brands?",
            "Yes. Send references and volume for each brand.",
          ],
          [
            "Are project files included?",
            "Request them in your brief so we can confirm formats and terms.",
          ],
          [
            "What about confidential footage?",
            "Agree on access and confidentiality before sharing files.",
          ],
        ],
      )
    : L(
        [
          [
            "Preciso contratar um pacote?",
            "Não. O primeiro corte é avulso. Você decide depois se quer continuar.",
          ],
          [
            "E se eu não souber qual trecho usar?",
            "Escolha edição sob medida. Incluímos a seleção de trechos no orçamento.",
          ],
          [
            "Como compartilho meus arquivos?",
            "No pedido, basta descrever o vídeo. Depois combinamos a transferência por link com acesso restrito.",
          ],
          [
            "Qual é o prazo e quantas revisões estão incluídas?",
            "Depende do material e da duração. Confirmamos os dois pontos por escrito antes de começar.",
          ],
        ],
        [
          [
            "Is a monthly plan required?",
            "No. Start with a single clip and decide later.",
          ],
          [
            "Can you pick the best moments?",
            "Choose custom editing and we’ll include highlight selection in the quote.",
          ],
          [
            "How do I send footage?",
            "Describe your project first. We’ll arrange a private transfer link after that.",
          ],
          [
            "How long will it take?",
            "We confirm turnaround and revisions in writing before the edit begins.",
          ],
        ],
      )
  )
    .map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`)
    .join("")}</div></section>
<section class="wrap closeout"><h2>${ag ? L("Vamos planejar o próximo lote?", "Ready to plan your next batch?") : L("Já escolheu o trecho?", "Picked a segment?")}</h2><div class="actions">${order(ag ? 2 : 0, ag ? agency : pilot)}${ag ? "" : order(1, L("Preciso de ajuda", "Help me choose"), false)}</div></section><footer><div class="wrap row">${logo}<a href="mailto:${email}">${email}</a><a href="#top">${L("Voltar ao topo", "Back to top")} ↑</a></div></footer>`;
  return { html, data: { en, ag, clips, email, names, types, price, icons } };
}
