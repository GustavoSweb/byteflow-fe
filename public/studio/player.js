const $ = (s) => document.querySelector(s),
  { en, ag, clips, email, names, types, price, icons, phone } = JSON.parse(
    $("#config").textContent,
  ),
  L = (p, e) => (en ? e : p);
let i = 0,
  manual = false;
function change(a, english = en) {
  const section = ["work", "agency", "prices", "team", "faq"].find((id) => {
    const box = document.getElementById(id).getBoundingClientRect();
    return box.top < 90 && box.bottom > 90;
  });
  location.href =
    (english ? "/en" : "") +
    "/edicao-de-video" +
    (a ? "/agencias" : "") +
    location.search +
    (section ? "#" + section : "");
}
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
const m = $("#modal"),
  reduce = matchMedia("(prefers-reduced-motion:reduce)");
let v,
  obs,
  visible = false;
function sync() {
  if (!visible || m.open || document.hidden) v.pause();
  else if (!manual && !reduce.matches && !navigator.connection?.saveData)
    v.play().catch(() => {});
}
document.addEventListener("visibilitychange", sync);
function toggle() {
  manual = !v.paused;
  if (manual) v.pause();
  else v.play().catch(() => watch(i));
}
function sound() {
  v.muted = !v.muted;
  control(
    "#sound",
    v.muted ? "mute" : "sound",
    v.muted ? L("Ativar som", "Unmute") : L("Silenciar", "Mute"),
  );
}
function control(id, k, t) {
  let b = $(id);
  b.innerHTML = ic(k);
  b.title = b.ariaLabel = t;
}
function switchClip(d) {
  if (v) {
    v.pause();
    obs.disconnect();
  }
  i = (i + d + clips.length) % clips.length;
  if (d) manual = false;
  let side = (n, k) =>
    '<button class="clip ' +
    k +
    '" onclick="switchClip(' +
    n +
    ')" aria-label="' +
    names[(i + n + clips.length) % clips.length] +
    '"><img alt="" src="' +
    clips[(i + n + clips.length) % clips.length].poster +
    '"></button>';
  $(".stage").innerHTML =
    side(-1, "left") +
    side(1, "right") +
    '<div class="clip front"><video playsinline muted loop preload="none" aria-label="' +
    names[i] +
    '" poster="' +
    clips[i].poster +
    '" src="' +
    clips[i].src +
    '"></video><div class="over">' +
    round("play", L("Reproduzir", "Play"), "toggle()", "toggle") +
    round("mute", L("Ativar som", "Unmute"), "sound()", "sound") +
    round("full", L("Ampliar", "Expand"), "watch(i)", "full") +
    '</div><progress class="progress" value="0"></progress></div>';
  $(".num").innerHTML = "0" + (i + 1) + " <span>/ 05</span>";
  v = $(".front video");
  v.muted = true;
  v.onclick = toggle;
  v.onerror = () => {
    control("#toggle", "play", L("Tentar novamente", "Retry"));
    $("#toggle").onclick = () => {
      v.load();
      toggle();
    };
  };
  v.onplay = v.onpause = () =>
    control(
      "#toggle",
      v.paused ? "play" : "pause",
      v.paused ? L("Reproduzir", "Play") : L("Pausar", "Pause"),
    );
  v.ontimeupdate = () =>
    ($(".progress").value = v.currentTime / v.duration || 0);
  obs = new IntersectionObserver(
    ([e]) => {
      visible = e.intersectionRatio >= 0.45;
      sync();
    },
    { threshold: [0.45] },
  );
  obs.observe(v);
}
function pop(title, body) {
  v.pause();
  m.innerHTML =
    '<div class="row"><h2>' +
    title +
    "</h2>" +
    round("close", L("Fechar", "Close"), "m.close()") +
    "</div>" +
    body;
  if (!m.open) m.showModal();
  m.scrollTop = 0;
}
m.onclose = () => {
  m.innerHTML = "";
  sync();
};
function switchVersion(raw) {
  const video = m.querySelector("video");
  const muted = video.muted;
  video.pause();
  video.poster = raw ? "/studio/raw.jpg" : clips[0].poster;
  video.src = raw ? "/studio/raw.mp4" : clips[0].src;
  video.muted = muted;
  m.querySelectorAll(".versions button").forEach((b, index) =>
    b.setAttribute("aria-pressed", String(index === Number(!raw))),
  );
  video.play().catch(() => {});
}
function watch(j) {
  pop(
    names[j],
    (j === 0
      ? '<div class="tabs versions"><button aria-pressed="false" onclick="switchVersion(true)">' +
        L("Antes", "Before") +
        ' · 24s</button><button aria-pressed="true" onclick="switchVersion(false)">' +
        L("Depois", "After") +
        " · 30s</button></div><p>" +
        L(
          "Avatar de IA gerado no HeyGen. Edição da ByteFlow.",
          "AI avatar generated with HeyGen. Edited by ByteFlow.",
        ) +
        "</p>"
      : "") +
      '<video controls playsinline muted autoplay poster="' +
      clips[j].poster +
      '" src="' +
      clips[j].src +
      '"></video><button class="btn prime" onclick="request(ag?2:0,' +
      j +
      ')">' +
      L("Quero esse estilo", "I want this style") +
      "</button>",
  );
}
function request(k, j = -1) {
  const biz = k === 2,
    cut = k === 0;
  const field = (name, html) => "<label>" + name + html + "</label>";
  const list = (id, items, x = 0) =>
    '<select name="' +
    id +
    '">' +
    items
      .map(
        (a, y) =>
          "<option " + (x === y ? "selected" : "") + ">" + a + "</option>",
      )
      .join("") +
    "</select>";
  pop(
    types[k],
    "<p>" +
      L(
        "Revise a mensagem e envie pelo canal de sua preferência.",
        "Review the message and send it using your preferred channel.",
      ) +
      "</p><form>" +
      field(
        L("Estilo de referência", "Reference style"),
        list("style", [L("A definir", "Undecided"), ...names], j + 1),
      ) +
      (biz
        ? field(
            L("E-mail de trabalho", "Work email"),
            '<input required type="email" name="mail">',
          ) +
          field(
            L("Formato", "Format"),
            list("format", [
              "Reels / Shorts",
              "YouTube",
              "Podcast",
              L("Vários formatos", "Mixed"),
            ]),
          ) +
          field(
            L("Vídeos por mês", "Videos per month"),
            list("volume", [
              L("Ainda não sei", "Not sure yet"),
              "1–4",
              "5–10",
              "11–20",
              "21+",
            ]),
          ) +
          field(
            L(
              "Referência ou prazo (opcional)",
              "Reference or deadline (optional)",
            ),
            '<input maxlength="450" name="notes">',
          )
        : field(
            L("Você já escolheu o trecho?", "Have you picked a segment?"),
            list(
              "mode",
              L(
                [
                  "Sim, tenho o trecho",
                  "Preciso de ajuda ou edição personalizada",
                ],
                [
                  "Yes, I have timestamps",
                  "I need selection or custom editing",
                ],
              ),
              cut ? 0 : 1,
            ),
          ) +
          '<p id="scope"></p>' +
          field(
            L("Tempos ou detalhes (opcional)", "Timing or details (optional)"),
            '<input maxlength="450" name="notes" placeholder="02:10 — 02:55">',
          )) +
      '<button class="btn prime">' +
      (biz
        ? L("Revisar pedido", "Review request")
        : L("Revisar mensagem", "Review message")) +
      "</button></form>",
  );
  const f = $("form");
  if (!biz) {
    f.mode.onchange = () => {
      let a = f.mode.selectedIndex;
      $("dialog h2").textContent = types[a];
      $("#scope").textContent = a
        ? L(
            "Seleção e edição sob medida exigem orçamento.",
            "Custom edits and selection require a quote.",
          )
        : L(
            "R$ 30 · Um corte vertical de até 60 s com legendas simples. Um por cliente.",
            "$10 · One vertical video up to 60s with simple captions. First order only.",
          );
    };
    f.mode.onchange();
  }
  f.onsubmit = (e) => {
    e.preventDefault();
    let d = Object.fromEntries(new FormData(f));
    let text = [
      L("Oi, ByteFlow!", "Hi ByteFlow!"),
      biz
        ? L(
            "Preciso de edição para minha agência.",
            "I need agency editing support.",
          )
        : f.mode.selectedIndex
          ? L(
              "Queria um orçamento para edição personalizada.",
              "I would like a custom quote.",
            )
          : L(
              "Quero testar o corte de R$ 30.",
              "I’d like to try the $10 edit.",
            ),
      d.style,
      d.format,
      biz ? d.volume + L(" vídeos/mês", " videos/month") : "",
      d.mail,
      d.notes,
      L("Qual seria o prazo?", "What’s your turnaround?"),
    ]
      .filter(Boolean)
      .join("\n");
    f.hidden = true;
    let q = document.createElement("div");
    m.append(q);
    q.innerHTML =
      '<textarea rows="7" aria-label="Preview"></textarea><button class="btn prime">' +
      L("Copiar texto", "Copy text") +
      '</button><button class="link">' +
      L("Voltar e editar", "Back to edit") +
      "</button>";
    let t = q.querySelector("textarea");
    t.value = text;
    const subject = types[biz ? 2 : f.mode.selectedIndex] + " | ByteFlow";
    function channel(title, href) {
      const a = document.createElement("a");
      a.className = "btn prime";
      a.textContent = title;
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      t.after(a);
    }
    function updateLinks() {
      q.querySelectorAll("a").forEach((a) => a.remove());
      const body = encodeURIComponent(t.value),
        sub = encodeURIComponent(subject);
      channel(
        L("Abrir Gmail", "Open Gmail"),
        "https://mail.google.com/mail/?view=cm&fs=1&to=" +
          encodeURIComponent(email) +
          "&su=" +
          sub +
          "&body=" +
          body,
      );
      channel(
        L("Abrir aplicativo de e-mail", "Open email app"),
        "mailto:" + email + "?subject=" + sub + "&body=" + body,
      );
      if (phone)
        channel("WhatsApp", "https://wa.me/" + phone + "?text=" + body);
    }
    t.oninput = updateLinks;
    updateLinks();
    q.querySelector(".link").onclick = () => {
      q.remove();
      f.hidden = false;
    };
    q.querySelector("button.prime").onclick = async (e) => {
      t.select();
      try {
        await navigator.clipboard.writeText(t.value);
        e.target.textContent = L("Copiado", "Copied");
      } catch {
        e.target.textContent = "Ctrl + C";
      }
    };
  };
}

switchClip(0);
