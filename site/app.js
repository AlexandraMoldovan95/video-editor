// Real material metadata, read straight off the running app for this exact sample project.
const MATERIAL = [
  {f:"16928481_1080_1920_50fps.mp4", m:"16s · 9:16 · 50fps"},
  {f:"16581829_1440_2560_60fps.mp4", m:"10.38s · 9:16 · 60fps"},
  {f:"15940078_2160_3840_30fps.mp4", m:"16.13s · 9:16 · 30fps"},
  {f:"16615054_2160_3840_25fps.mp4", m:"10.12s · 9:16 · 25fps"},
  {f:"16931601_1080_1920_120fps.mp4", m:"7.43s · 9:16 · 120fps"},
  {f:"17198558_3840_2160_30fps.mp4", m:"14.01s · 16:9 · 30fps"},
  {f:"12772832_1080_1920_30fps.mp4", m:"13.3s · 9:16 · 30fps"},
  {f:"pexels-ayse-ela-dikye-49914919-16268987.jpg", m:"photo · 9:16"},
  {f:"pexels-hayriyenur-351892318-39457179.jpg", m:"photo · 16:9"},
  {f:"pexels-santesson89-37765467.jpg", m:"photo · 9:16"},
];

// Real EDLs: energetic_reel and calm_vlog are hand-built examples matching their preset's rules
// (app/demo_presets.py); travel_story is Claude's actual output for this material, as currently
// edited in the live project (matches the plan in the screenshot on the GitHub README/project page).
const PRESETS = {
  travel_story: {
    label: "Cinematic travel story",
    chips: ["Target 15s", "Pace medium", "Color warm", "Vertical fit: blurred background", "Transitions subtle"],
    reasoning: "We open with the whirling dervish (black & white, strong visual impact), then move through the warm, light-filled scenes (the forest with sun rays, the ferry at sunset, the horse at dusk) for rhythm, followed by the boat with Istanbul and the waterfall. A calm ending with the zoom-in photos and the horizontal clip on a blurred background. Cuts vary between 2 and 3 seconds; total ≈15s. The color starts from a warm base, with small adjustments for the black-and-white clips (reduced saturation) and the darker ones (brightness).",
    clips: [
      {source:"16928481_1080_1920_50fps.mp4", in:1.5, out:4.0, fit:"crop_center", brightness:0.02, contrast:1.1, saturation:1.0, warmth:0.05},
      {source:"16581829_1440_2560_60fps.mp4", in:1.0, out:3.78, fit:"crop_center", brightness:0.02, contrast:1.05, saturation:1.1, warmth:0.08},
      {source:"15940078_2160_3840_30fps.mp4", in:5.0, out:7.93, fit:"crop_center", brightness:0.08, contrast:1.05, saturation:1.1, warmth:0.08},
      {source:"pexels-hayriyenur-351892318-39457179.jpg", duration:2.0, fit:"blur_pad", brightness:0.02, contrast:1.05, saturation:1.1, warmth:0.08},
      {source:"16615054_2160_3840_25fps.mp4", in:2.88, out:5.5, fit:"crop_center", brightness:0.03, contrast:1.05, saturation:1.1, warmth:0.08},
      {source:"pexels-santesson89-37765467.jpg", duration:2.2, fit:"crop_center", brightness:0.03, contrast:1.05, saturation:1.1, warmth:0.08},
    ],
  },
  energetic_reel: {
    label: "Energetic reel",
    chips: ["Target 15s", "Pace fast", "Color contrast", "Transitions dynamic", "Text title only"],
    reasoning: "",
    clips: [
      {source:"16931601_1080_1920_120fps.mp4", in:0.5, out:1.7, fit:"crop_center", brightness:0.0, contrast:1.2, saturation:1.15, warmth:0.0, tr:"slideleft"},
      {source:"12772832_1080_1920_30fps.mp4", in:2.0, out:3.2, fit:"crop_center", brightness:0.0, contrast:1.2, saturation:1.15, warmth:0.0, tr:"slideleft"},
      {source:"16581829_1440_2560_60fps.mp4", in:1.0, out:2.3, fit:"crop_center", brightness:0.02, contrast:1.22, saturation:1.18, warmth:0.0, tr:"circleclose"},
      {source:"16615054_2160_3840_25fps.mp4", in:3.0, out:4.2, fit:"crop_center", brightness:0.0, contrast:1.2, saturation:1.15, warmth:0.0, tr:"wipeleft"},
      {source:"16928481_1080_1920_50fps.mp4", in:5.0, out:6.2, fit:"crop_center", brightness:-0.02, contrast:1.2, saturation:1.15, warmth:0.0, tr:"smoothleft"},
      {source:"15940078_2160_3840_30fps.mp4", in:2.0, out:3.2, fit:"crop_center", brightness:0.0, contrast:1.2, saturation:1.15, warmth:0.0, tr:"circleopen"},
      {source:"17198558_3840_2160_30fps.mp4", in:1.0, out:2.2, fit:"blur_pad", brightness:0.0, contrast:1.2, saturation:1.15, warmth:0.0, tr:"slideup"},
      {source:"12772832_1080_1920_30fps.mp4", in:5.0, out:6.1, fit:"crop_center", brightness:0.0, contrast:1.2, saturation:1.15, warmth:0.0, tr:"fadewhite"},
      {source:"16931601_1080_1920_120fps.mp4", in:2.5, out:3.7, fit:"crop_center", brightness:0.0, contrast:1.2, saturation:1.15, warmth:0.0, tr:"slideleft"},
      {source:"16928481_1080_1920_50fps.mp4", in:8.0, out:9.1, fit:"crop_center", brightness:-0.02, contrast:1.2, saturation:1.15, warmth:0.0, tr:"circleclose"},
      {source:"pexels-santesson89-37765467.jpg", duration:2.0, fit:"crop_center", brightness:0.0, contrast:1.2, saturation:1.15, warmth:0.0, tr:"wipeleft"},
    ],
  },
  calm_vlog: {
    label: "Calm vlog",
    chips: ["Target 40s", "Pace slow", "Color warm", "Vertical fit: blurred background", "Transitions subtle"],
    reasoning: "",
    clips: [
      {source:"15940078_2160_3840_30fps.mp4", in:0.0, out:4.5, fit:"crop_center", brightness:0.02, contrast:1.05, saturation:1.1, warmth:0.08},
      {source:"16928481_1080_1920_50fps.mp4", in:2.0, out:6.0, fit:"crop_center", brightness:0.02, contrast:1.05, saturation:1.1, warmth:0.08, tr:"fade"},
      {source:"17198558_3840_2160_30fps.mp4", in:0.5, out:4.5, fit:"blur_pad", brightness:0.03, contrast:1.05, saturation:1.08, warmth:0.07, tr:"dissolve"},
      {source:"12772832_1080_1920_30fps.mp4", in:1.0, out:5.0, fit:"crop_center", brightness:0.02, contrast:1.05, saturation:1.1, warmth:0.08, tr:"fade"},
      {source:"16581829_1440_2560_60fps.mp4", in:0.5, out:4.0, fit:"crop_center", brightness:0.02, contrast:1.05, saturation:1.1, warmth:0.08, tr:"dissolve"},
      {source:"16615054_2160_3840_25fps.mp4", in:0.5, out:4.0, fit:"crop_center", brightness:0.02, contrast:1.05, saturation:1.1, warmth:0.08, tr:"fade"},
      {source:"16931601_1080_1920_120fps.mp4", in:0.3, out:3.8, fit:"crop_center", brightness:0.02, contrast:1.05, saturation:1.1, warmth:0.08, tr:"fadeblack"},
      {source:"pexels-hayriyenur-351892318-39457179.jpg", duration:4.0, fit:"blur_pad", brightness:0.03, contrast:1.05, saturation:1.08, warmth:0.07, tr:"fade"},
      {source:"15940078_2160_3840_30fps.mp4", in:8.0, out:12.0, fit:"crop_center", brightness:0.02, contrast:1.05, saturation:1.1, warmth:0.08, tr:"dissolve"},
      {source:"pexels-ayse-ela-dikye-49914919-16268987.jpg", duration:3.5, fit:"crop_center", brightness:0.03, contrast:1.05, saturation:1.08, warmth:0.07, tr:"fade"},
    ],
  },
};

// the same words the app shows (TR_LABELS in static/index.html)
const TR_NAMES = {slideleft:"slide to the left", circleclose:"closing circle", wipeleft:"wipe to the left",
  smoothleft:"smooth slide to the left", circleopen:"opening circle", slideup:"slide up", fadewhite:"fade through white",
  fade:"fade", dissolve:"dissolve", fadeblack:"fade through black"};

function fmtNum(n){
  const s = n.toFixed(2).replace(/0+$/,"").replace(/\.$/,"");
  return s === "" || s === "-" ? "0" : s;
}
function signed(n){ return (n >= 0 ? "+" : "") + fmtNum(n); }
// The clip's colour in words, only what differs from the original, as the app shows it
// ("Colour: contrast 1.2× · saturation 1.15×"; it used to read "B 0 · C 1.2× · S 1.15× · W 0").
function colourSummary(c){
  const parts = [];
  if (Math.abs((c.brightness ?? 0)) > 1e-6) parts.push(`brightness ${signed(c.brightness)}`);
  if (Math.abs((c.contrast ?? 1) - 1) > 1e-6) parts.push(`contrast ${fmtNum(c.contrast)}×`);
  if (Math.abs((c.saturation ?? 1) - 1) > 1e-6) parts.push(`saturation ${fmtNum(c.saturation)}×`);
  if (Math.abs((c.warmth ?? 0)) > 1e-6) parts.push(`warmth ${signed(c.warmth)}`);
  return parts.length ? `Colour: ${parts.join(" · ")}` : "Colour: unchanged";
}

function renderMaterial(){
  const grid = document.getElementById("material-grid");
  grid.innerHTML = MATERIAL.map(m => `
    <div class="thumb-card">
      <img src="images/video-editor-demo/${m.f.replace(/\.(mp4|jpg)$/,'')}.jpg" alt="${m.f}" loading="lazy">
      <div class="nm">${m.f}</div>
      <div class="mt">${m.m}</div>
    </div>`).join("");
}

function renderPlan(key){
  const p = PRESETS[key];

  document.getElementById("preset-row").innerHTML = Object.keys(PRESETS).map(k => `
    <button class="preset-btn${k===key?' active':''}" data-key="${k}">${PRESETS[k].label}</button>`).join("");
  document.querySelectorAll(".preset-btn").forEach(b => b.addEventListener("click", () => renderPlan(b.dataset.key)));

  document.getElementById("chip-row").innerHTML = p.chips.map(c => `<span class="vchip">${c}</span>`).join("");

  const rb = document.getElementById("reasoning-box");
  if (p.reasoning) {
    rb.className = "reasoning-box";
    rb.textContent = p.reasoning;
  } else {
    rb.className = "reasoning-box empty";
    rb.textContent = "No AI reasoning for this one: a hand-built example matching the preset's own rules, not a live model call.";
  }

  document.getElementById("timeline-list").innerHTML = p.clips.map((c, i) => {
    const dur = c.duration != null ? c.duration : (c.out - c.in);
    const range = c.duration != null ? `photo · ${fmtNum(dur)}s` : `${fmtNum(c.in)}–${fmtNum(c.out)}s · ${fmtNum(dur)}s`;
    const fit = c.fit === "blur_pad" ? "blurred" : "crop";
    // only a real transition gets a line, as in the app (a "| direct cut" line under every other clip read as a stray mark)
    const trLabel = i > 0 && c.tr ? `<div class="ct">↘ transition in: ${TR_NAMES[c.tr] || c.tr}</div>` : "";
    return `
      <div class="clip-row">
        <div class="cn">${i + 1}</div>
        <div class="cf">${c.source}</div>
        <div class="cd">${range} · ${fit}</div>
        <div class="cv">${colourSummary(c)}</div>
        ${trLabel}
      </div>`;
  }).join("");
}

renderMaterial();
renderPlan("travel_story");

// Hero reel plays muted on a loop, except for people who asked their system to reduce motion:
// for them it stays on its first frame, with controls to play it by choice.
(function () {
  const reel = document.querySelector(".hero-reel video");
  if (reel && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reel.removeAttribute("autoplay");
    reel.pause();
    reel.controls = true;
  }
})();

// Subtle scroll-reveal for each section - fade up into view once, same pattern as the portfolio
// site (visible-by-default if JS doesn't run or IntersectionObserver is missing, plus a safety
// timeout so nothing can get permanently stuck invisible). Respects prefers-reduced-motion via CSS.
(function () {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach((el) => io.observe(el));
  setTimeout(() => els.forEach((el) => el.classList.add("is-visible")), 2000);
})();

// The light/dark button: switches the theme and saves the choice (the script in <head> puts it on before
// the page is drawn next time); with nothing saved, the system setting decides. aria-pressed = dark on.
(function () {
  const root = document.documentElement, btn = document.getElementById("themeToggle");
  if (!btn) return;
  const isDark = () => root.getAttribute("data-theme") !== "light";
  const sync = () => btn.setAttribute("aria-pressed", String(isDark()));
  btn.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("ve-site-theme", next); } catch (e) { /* not saved: lasts this visit */ }
    sync();
  });
  sync();
})();

// "Back to top": shown only on a page at least two screens tall, after half a screen of scrolling
// (at the top, or on a short page, it would only be in the way). Checked again on scroll, resize and
// any change in the page's height. A click scrolls up (instantly with reduced motion) and puts
// keyboard focus on the first link, at the top.
(function () {
  const btn = document.getElementById("toTop");
  if (!btn) return;
  const shouldShow = (y, vh, ph) => ph >= vh * 2 && y >= vh / 2;
  let queued = false;
  const update = () => {
    queued = false;
    btn.classList.toggle("is-shown", shouldShow(window.scrollY, window.innerHeight, document.documentElement.scrollHeight));
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  if ("ResizeObserver" in window) new ResizeObserver(queue).observe(document.body);
  btn.addEventListener("click", () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    const first = document.querySelector(".brand");
    if (first) first.focus({ preventScroll: true });
  });
  update();
})();

// The app picture opens large: a magnifier button in its corner, and the picture itself can be
// clicked too. It opens in a <dialog> over a dark backdrop, with its description and a link to the
// full-size file. Esc, the close button or a click beside the picture closes it, and focus goes back
// to the button. The light and dark versions share one button: it opens the one shown.
(function () {
  const frame = document.querySelector(".hero-media");
  const imgs = frame ? [...frame.querySelectorAll("img")] : [];
  if (!imgs.length || typeof HTMLDialogElement !== "function") return;

  const make = (tag, cls, attrs = {}) => {
    const el = document.createElement(tag);
    el.className = cls;
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  };
  const dialog = make("dialog", "zoom-dialog", { "aria-label": "Enlarged picture" });
  const closeBtn = make("button", "zoom-close", { type: "button", "aria-label": "Close" });
  closeBtn.textContent = "×";
  const big = make("img", "zoom-img", { alt: "" });   // its src is set each time it opens; the caption describes it
  const caption = make("p", "zoom-caption");
  const full = make("a", "zoom-full", { target: "_blank", rel: "noopener" });
  full.textContent = "Open full size";
  dialog.append(closeBtn, big, caption, full);
  document.body.append(dialog);

  // As large as the window allows, but at most twice the file's own size.
  const fit = () => {
    const nw = big.naturalWidth, nh = big.naturalHeight;
    if (!nw || !nh) return;
    const scale = Math.min(Math.min(window.innerWidth * 0.96, 1800) / nw, (window.innerHeight - 170) / nh, 2);
    big.style.width = `${Math.round(nw * scale)}px`;
  };
  big.addEventListener("load", fit);
  window.addEventListener("resize", () => { if (dialog.open) fit(); });

  const wrap = make("span", "zoom-wrap");
  imgs[0].before(wrap);
  wrap.append(...imgs);
  const btn = make("button", "zoom-btn", { type: "button", "aria-label": "Enlarge picture" });
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  for (const [k, v] of [["viewBox", "0 0 24 24"], ["fill", "none"], ["stroke", "currentColor"], ["stroke-width", "2"],
    ["stroke-linecap", "round"], ["stroke-linejoin", "round"], ["aria-hidden", "true"]]) svg.setAttribute(k, v);
  const lens = document.createElementNS(NS, "circle");
  for (const [k, v] of [["cx", "11"], ["cy", "11"], ["r", "7"]]) lens.setAttribute(k, v);
  const marks = document.createElementNS(NS, "path");
  marks.setAttribute("d", "M21 21l-4.35-4.35M11 8v6M8 11h6");
  svg.append(lens, marks);
  btn.append(svg);
  wrap.append(btn);

  const open = () => {
    const shown = imgs.find((im) => im.getClientRects().length > 0) || imgs[0];
    const src = shown.currentSrc || shown.src;
    caption.textContent = shown.alt;
    big.style.width = "";
    big.src = src;
    full.href = src;
    if (big.complete) fit();
    document.documentElement.classList.add("zoom-open");
    dialog.showModal();
  };
  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("zoom-open");
    btn.focus({ preventScroll: true });
  });
  closeBtn.addEventListener("click", () => dialog.close());
  // A click on the backdrop or beside the picture closes; on the picture, its text or its link it doesn't.
  dialog.addEventListener("click", (e) => { if (![big, caption, full].includes(e.target)) dialog.close(); });
  btn.addEventListener("click", open);
  for (const im of imgs) im.addEventListener("click", open);
})();
