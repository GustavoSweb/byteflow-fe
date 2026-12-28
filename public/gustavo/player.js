const dialog = document.querySelector("dialog");
const video = dialog.querySelector("video");
const find = selector => dialog.querySelector(selector);
const modes = find("#modes");
const note = find("#note");
const versions = [...modes.querySelectorAll("button")];
const seek = find("#seek");
const play = find("#playback");
const sound = find("#sound");
const expand = find("#expand");
const projection = find(".projection");
const titles = [...document.querySelectorAll(".grid h3")].map(h => h.textContent);
let current = 0;
const clock = time => Number.isFinite(time) ? String(Math.floor(time/60)).padStart(2,"0") + ":" + String(Math.floor(time%60)).padStart(2,"0") : "--:--";
const nameControl = (button, text) => {
  button.title = text;
  button.setAttribute("aria-label", text);
};
function showClip(button) {
  const source = button.dataset.video;
  const podcast = versions.some(version => version.dataset.video === source);
  const compare = dialog.open && current === 1 && podcast;
  if (compare && button.getAttribute("aria-pressed") === "true") return;
  const position = compare && !video.ended && video.duration ? video.currentTime / video.duration : 0;
  const resume = !compare || !video.paused || video.ended;
  current = podcast ? 1 : covers.indexOf(button);
  const next = (current + 1) % covers.length;
  find("#number").textContent = String(current+1).padStart(2,"0");
  find("#titulo").textContent = titles[current];
  find("#next strong").textContent = titles[next];
  find("#next img").src = covers[next].querySelector("img").src;
  note.textContent = podcast
    ? "Demonstração com avatar de IA. Compare a gravação original com o corte final."
    : current ? "Equipe ByteFlow · " + (current < 4 ? "Português" : "Espanhol") : "Estudo independente de edição a partir de uma palestra pública.";
  modes.hidden = !podcast;
  versions.forEach(version => version.setAttribute("aria-pressed", String(version.dataset.video === source)));
  if (!dialog.open) dialog.showModal();
  if (!compare && !paused) {
    find("#titulo").animate([{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0)"}],{duration:440,easing:"ease-out"});
  }
  syncPreview();
  release(video);
  video.poster = covers[current].querySelector("img").src;
  video.src = resolveVideo(source);
  video.onloadedmetadata = () => {
    if (position) video.currentTime = position * video.duration;
    updateTime();
  };
  if (resume) video.play().catch(() => {});
}
document.querySelectorAll("[data-video]").forEach(button => {
  button.onclick = () => showClip(button);
});
function updateTime() {
  seek.max = video.duration || 1;
  seek.value = video.currentTime;
  seek.style.setProperty("--read", (seek.value / seek.max * 100) + "%");
  find("#elapsed").textContent = clock(video.currentTime);
  find("#duration").textContent = clock(video.duration);
  seek.setAttribute("aria-valuetext", clock(video.currentTime));
}
function updatePlay() {
  nameControl(play, video.paused ? "Reproduzir" : "Pausar");
  play.querySelector("path").setAttribute("d", video.paused ? "M7 5v14l12-7Z" : "M7 4v16M17 4v16");
  play.querySelector("path").setAttribute("fill",video.paused ? "currentColor" : "none");
}
seek.oninput = () => {
  if (video.duration) video.currentTime = Number(seek.value);
  updateTime();
};
video.ontimeupdate = updateTime;
video.onplay = video.onpause = updatePlay;
video.onclick = play.onclick = () => video.paused ? video.play().catch(() => {}) : video.pause();
sound.onclick = () => {video.muted = !video.muted;};
video.onvolumechange = () => {
  sound.classList.toggle("muted", video.muted);
  nameControl(sound,video.muted ? "Ativar som" : "Silenciar");
};
expand.hidden = !projection.requestFullscreen && !video.webkitEnterFullscreen;
expand.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (projection.requestFullscreen) await projection.requestFullscreen();
    else video.webkitEnterFullscreen();
  } catch { video.controls = true; }
};
document.addEventListener("fullscreenchange", () => nameControl(expand, document.fullscreenElement ? "Sair da tela cheia" : "Tela cheia"));
find("#prev").onclick = () => showClip(covers[(current + covers.length - 1) % covers.length]);
find("#next").onclick = () => showClip(covers[(current + 1) % covers.length]);
dialog.onkeydown = e => {
  if (e.target === seek) return;
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    e.preventDefault();
    video.currentTime = Math.max(0,video.currentTime + (e.key === "ArrowRight" ? 5 : -5));
  }
  if (e.code === "Space" && e.target === find("#close")) {e.preventDefault();play.click();}
};
video.controls = false;
video.onerror = () => {
  if (video.hasAttribute("src")) note.textContent = "Não foi possível carregar o vídeo. Tente abrir novamente.";
};
find("#close").onclick = () => dialog.close();
dialog.onclose = () => {
  video.pause();
  release(video);
  syncPreview();
  video.load();
};

const root = document.documentElement;
const motion = document.querySelector("#motion");
const toggle = document.querySelector("#toggle");
const preview = document.querySelector(".front video");
const slider = document.querySelector(".transport input");
const output = document.querySelector("output");
const covers = [...document.querySelectorAll(".cover")];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let paused = reduced.matches;
let stopped = false;
let visible = false;
const previewPath = index => new URL("p" + index + ".mp4", document.querySelector(".left img").src).href;
function resolveVideo(source) { return source; }
function release(el) {
  if (el.src.startsWith("blob:")) URL.revokeObjectURL(el.src);
  el.removeAttribute("src");
}
function label(button, off, name) {
  button.classList.toggle("off", off);
  button.title = (off ? "Reproduzir " : "Pausar ") + name;
  button.setAttribute("aria-label", button.title);
}
function syncPreview() {
  label(toggle, stopped || paused, "prévia");
  if (stopped || paused || !visible || document.hidden || dialog.open) {
    preview.pause();
    return;
  }
  if (!preview.hasAttribute("src")) preview.src = resolveVideo(previewPath(1));
  preview.muted = true;
  preview.play().catch(err => {
    if (err.name !== "AbortError") { stopped = true; label(toggle, true, "prévia"); }
  });
}
function setMotion(value) {
  paused = value;
  root.classList.toggle("paused", value);
  label(motion, value, "animações");
  if (value) {
    document.querySelectorAll(".cover video").forEach(removeClip);
    document.querySelector(".photo").style.removeProperty("--dy");
  }
  syncPreview();
}
motion.onclick = () => setMotion(!paused);
reduced.onchange = () => setMotion(reduced.matches);
toggle.onclick = () => {
  if (paused) { stopped = false; setMotion(false); }
  else { stopped = !stopped; syncPreview(); }
};
preview.onloadeddata = () => preview.classList.add("ready");
preview.ontimeupdate = () => {
  slider.value = preview.currentTime;
  slider.style.setProperty("--pos", (preview.currentTime / 30 * 100) + "%");
  output.textContent = "00:" + String(Math.floor(preview.currentTime)).padStart(2,"0");
};
slider.oninput = () => {
  if (!preview.hasAttribute("src")) {
    preview.preload = "auto";
    preview.src = resolveVideo(previewPath(1));
  }
  preview.currentTime = Number(slider.value);
};
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncPreview();
}).observe(preview);
document.addEventListener("visibilitychange", syncPreview);
document.querySelectorAll("[data-open]").forEach(btn => {
  btn.onclick = () => showClip(covers[Number(btn.dataset.open)]);
});
function removeClip(el) {
  el.pause();
  release(el);
  el.load();
  el.remove();
}
covers.forEach((cover, index) => {
  cover.onpointerenter = event => {
    if (paused || event.pointerType !== "mouse" || cover.querySelector("video")) return;
    const el = document.createElement("video");
    el.loop = el.muted = el.playsInline = true;
    el.src = resolveVideo(previewPath(index));
    el.onplaying = () => el.classList.add("ready");
    cover.append(el);
    el.play().catch(() => {});
  };
  cover.onpointerleave = () => cover.querySelectorAll("video").forEach(removeClip);
  cover.addEventListener("click", cover.onpointerleave);
});
setMotion(paused);
let n = 0;
document.querySelectorAll("h1 span").forEach(line => {
  [...line.childNodes].filter(child => child.nodeType === 3).forEach(text => {
    text.replaceWith(...Array.from(text.data, char => {
      const glyph = document.createElement("strong");
      glyph.textContent = char;
      glyph.style.setProperty("--n", n++);
      return glyph;
    }));
  });
});
const reveal = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach(({target}, index) => {
    target.style.animationDelay = index * 65 + "ms";
    target.classList.add("in");
    reveal.unobserve(target);
  });
});
document.querySelectorAll(".reveal").forEach(el => reveal.observe(el));
const photo = document.querySelector(".photo");
window.addEventListener("scroll", () => {
  if (paused) return;
  const box = photo.getBoundingClientRect();
  if (box.top < innerHeight && box.bottom > 0)
    photo.style.setProperty("--dy", (box.top / innerHeight * 5 - 2) + "%");
}, {passive:true});
const stage = document.querySelector(".stage");
stage.onpointermove = event => {
  if (paused || event.pointerType !== "mouse") return;
  const bounds = stage.getBoundingClientRect();
  stage.style.setProperty("--tiltX", ((event.clientX - bounds.left) / bounds.width - .5) * 12 + "deg");
  stage.style.setProperty("--tiltY", (.5 - (event.clientY - bounds.top) / bounds.height) * 10 + "deg");
};
stage.onpointerleave = () => {
  stage.style.removeProperty("--tiltX");
  stage.style.removeProperty("--tiltY");
};
