/* ============================================================
   Golden Hour — script
   Personalize the CONFIG block below.
   ============================================================ */

const CONFIG = {
  /* ⭐ THE ARCHIVE — drop the files into "assets".
     Each entry tries .jpg, then .png, then .jpeg. */
  photos: [
    {
      file: "photo1.png",
      caption: "Two halves, one whole heart 💗",
      hero: true,
    },
    { file: "photo2.png", caption: "“My Wifey” drawing ⭐" },
    { file: "photo3.png", caption: "Our grumpy little cat 🐱" },
    { file: "photo4.jpg", caption: "Love Ones — Koni ♥ Yana 🤝" },
    { file: "photo5.png", caption: "Us in Roblox 🍓🎮" },
    { file: "photo6.png", caption: "Half-heart over video call 🤍" },
    { file: "photo7.png", caption: "Playtime — just the two of us 🏆" },
    { file: "photo8.png", caption: "OOTD check, Roblox edition 🍓" },
    { file: "photo9.png", caption: "My light in the dark 🏮" },
    { file: "photo10.png", caption: "Close-up of your cute face 🍓" },
    { file: "photo11.png", caption: "A walk through the mansion 🏰" },
    { file: "photo12.png", caption: "My hero ⚔️" },
    { file: "photo13.png", caption: "It was destiny ✨" },
    { file: "photo14.png", caption: "Lava run, chain hands 🧗‍♀️🔥" },
    { file: "photo15.png", caption: "In the dark, I won't let go 🖤" },
    { file: "photo16.png", caption: "Chess at sunset ♟️🌇" },
    { file: "photo17.png", caption: "Drawing together over video call 🎨" },
    {
      file: "second13.png",
      caption: "Calls habang nagguguhit — favorite multitasking 🎨☎️",
    },
    {
      file: "second14.png",
      caption: "Koni & Yana as cats, puso pa ang buntot 🐱💗",
    },
    {
      file: "second15.jpg",
      caption: "Puzzle pieces: YOU & ME, laging magkakabit 🧩",
    },
    {
      file: "second16.jpg",
      caption: "Jellyfish drawings natin, pareho pa rin ang vibe 🌊🎨",
    },
    { file: "second17.jpg", caption: "Drawing spider sa call 🎨☎️" },
    {
      file: "second18.jpg",
      caption: "Mga filter na kalokohan, tawa pa rin tayo 😭✨",
    },
    {
      file: "second19.jpg",
      caption: "Screenshot sa call — my girl, always 🌸",
    },
    {
      file: "second20.jpg",
      caption: "Kahit sa reflection ng screen, ikaw pa rin 🖥️💗",
    },
  ],

  /* ⭐ MONTH THREE WALL — the newest photos on the wall.
     Point these at your newest files (or add third1, third2…). */
  thirdPhotos: [
    { file: "third1.png", caption: "My favorite person in the world 💗" },
    {
      file: "third2.png",
      caption: "Peace sign sabay sa call — kitang-kita ang ngiti natin ✌️💗",
    },
    {
      file: "third3.png",
      caption: "Tricycle ride sa dilim, kasama pa rin kita 🛺🌙",
    },
    {
      file: "third4.png",
      caption: "Kahit nakakatakot ang daan, ikaw ang kasama ko 🛺💗",
    },
    {
      file: "third5.png",
      caption: "Yanna sa tricycle — ganda pa rin kahit madilim 🍓😄",
    },
    {
      file: "third6.png",
      caption: "Answer the phone! Kahit sa Roblox, tinatawagan kita 📞🍓",
    },
    {
      file: "third7.png",
      caption: "Nag-explore sa madilim na bahay, ikaw ang ilaw ko 🕯️🍓",
    },
    {
      file: "third8.png",
      caption: "Holding hands with yanna — hawak kamay sa pink world ✨",
    },
    {
      file: "third9.png",
      caption: "Blossom world with my love, ayaw ko pang mag-lobby 🌸🐼",
    },
    {
      file: "third10.png",
      caption: "Start ng obby, pero ikaw pa rin ang finish line 🏁💗",
    },
    {
      file: "third11.png",
      caption: "Beach Hangout date — kotse at ikaw, kumpleto na 🌊🚗",
    },
    {
      file: "third12.png",
      caption: "Dalawang kotse, isang puso — road trip sa beach 🚙🌅",
    },
    {
      file: "third13.png",
      caption: "Sa ilalim ng pulang payong, ikaw pa rin ang saya 🌂💗",
    },
    {
      file: "third14.png",
      caption: "Sit muna tayo, sabay sa hanging dagat 🪑🌊",
    },
    {
      file: "third15.png",
      caption: "Golden hour sa beach, golden ka pa rin sa'kin 🌇💛",
    },
    {
      file: "third16.png",
      caption: "Star-gazing sa boardwalk, tayo lang dalawa 🌌💫",
    },
    {
      file: "third17.png",
      caption: "Blue sky, blue sea, pero ikaw ang kulay ng araw ko 💙",
    },
    {
      file: "third18.png",
      caption: "Likod mo lang, pero alam ko nang ikaw iyon 🌴💗",
    },
    {
      file: "third19.png",
      caption: "Two halves, one heart — same pa rin tayo 🤍",
    },
    {
      file: "third20.png",
      caption: "Whole call, puro ikaw ang nasa screen ko 🖥️💗",
    },
    {
      file: "third21.png",
      caption: "Japanese dinner date sa Roblox, sakura ang backdrop 🍜🌸",
    },
    {
      file: "third22.png",
      caption: "Fine dining with my fine girl — sakura date 🌸🥢",
    },
    {
      file: "third23.png",
      caption: "Heart Arch — strike a pose! Puso pa rin ang pose natin 💗",
    },
    {
      file: "third24.png",
      caption: "Swing sa ilalim ng sakura, tahimik pero masaya 🌸🌙",
    },
    {
      file: "third25.png",
      caption: "Buwan at sakura, ikaw ang sentro ng gabi 🌕💗",
    },
    {
      file: "third26.png",
      caption:
        "Gazebo na pinaligiran ng ilaw, para tayong nasa fairy tale ✨🏮",
    },
    {
      file: "third27.png",
      caption: "Naka-frame na tayo — paborito kong litrato 📸💗",
    },
    {
      file: "third28.png",
      caption: "Golden field, cherry blossoms, at ikaw — perfect scene 🌾🌸",
    },
    {
      file: "third29.png",
      caption: "Nagliliwanag ang damo, pero ikaw pa rin ang pinakamaliwanag ✨",
    },
    {
      file: "third30.png",
      caption: "Close-up sa ilalim ng sakura, ang ganda mo pa rin 🌸😍",
    },
    {
      file: "third31.png",
      caption: "Stargaze tayo, pero sa'yo pa rin nakatingin ang mata ko 🌌💗",
    },
    {
      file: "third32.png",
      caption: "Lotus pond swim, sabay lumulutang sa saya 🪷🌊",
    },
    {
      file: "third33.png",
      caption: "Heart-shaped sakura tunnel — para sa'yo itong daan 🌸💗",
    },
    {
      file: "third34.png",
      caption: "Pose naman diyan! Boardwalk date with my girl 🎉🌸",
    },
    {
      file: "third35.png",
      caption: "Buwan sa harap, ikaw sa tabi — kumpleto ang gabi 🌕💗",
    },
    {
      file: "third36.png",
      caption: "Kahit tahimik lang, ramdam ko ang yakap mo 🌙",
    },
    {
      file: "third37.png",
      caption:
        "Follow the trail — kahit sa horror game, ikaw ang kasama ko 🔦🌲",
    },
    {
      file: "third38.png",
      caption:
        "1000hours sa discord, pero ikaw pa rin ang pinaka-special sa'kin 💗",
    },
    {
      file: "third39.png",
      caption:
        "Scooter ride sa roblox — kahit virtual, ramdam ko ang saya 🛴💗",
    },
  ],

  /* ⭐ YOUR SONG — drop your own file at "assets/music.mp3".
     Change the title/artist so the player shows the right name. */
  music: {
    src: "assets/music.mp3",
    title: "golden hour",
    artist: "JVKE",
  },
};

/* ---------------- helpers ---------------- */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const HEART_CHARS = ["♥", "♥", "♡", "❤"];
const SPARK_CHARS = ["✦", "✧", "✶", "·", "♥"];
const WARM_COLORS = ["#ffd98f", "#f2b96b", "#e08a4c", "#d97f74", "#fff0c2"];
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
const finePointer = window.matchMedia(
  "(hover: hover) and (pointer: fine)",
).matches;

/* pointer state shared by the dust + sun */
const pointer = { x: 0, y: 0, has: false };

/* ============================================================
   1. INTRO — enter the golden hour
   ============================================================ */
const intro = $("#intro");
const openBtn = $("#openBtn");
const sunDisc = $("#filmReel");

/* open directly: index.html?skipintro */
const skipIntro = new URLSearchParams(window.location.search).has("skipintro");
if (intro && skipIntro) {
  intro.hidden = true;
} else {
  document.body.classList.add("is-locked", "is-intro");
}

let introOpening = false;
function openSurprise() {
  if (!intro || introOpening) return;
  introOpening = true;
  intro.classList.add("is-open");
  playMusic();
  setTimeout(() => {
    intro.classList.add("is-out");
    document.body.classList.remove("is-locked", "is-intro");
  }, 760);
  setTimeout(() => {
    intro.hidden = true;
  }, 1850);
}

if (openBtn) openBtn.addEventListener("click", openSurprise);
if (sunDisc) {
  sunDisc.addEventListener("click", openSurprise);
  sunDisc.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openSurprise();
    }
  });
}

/* ============================================================
   2. GOLDEN DUST
   ============================================================ */
const canvas = $("#dust");
const ctx = canvas ? canvas.getContext("2d") : null;
let W = 0;
let H = 0;
let motes = [];
const dpr = Math.min(window.devicePixelRatio || 1, 2);

function makeMote(anywhere) {
  return {
    x: Math.random() * W,
    y: anywhere ? Math.random() * H : H + 20,
    r: 0.7 + Math.random() * 2.4,
    vy: -(0.08 + Math.random() * 0.32),
    vx: (Math.random() - 0.5) * 0.16,
    sway: Math.random() * Math.PI * 2,
    swaySpeed: 0.004 + Math.random() * 0.01,
    alpha: 0.25 + Math.random() * 0.5,
    phase: Math.random() * Math.PI * 2,
    speed: 0.4 + Math.random() * 1.2,
    depth: 0.3 + Math.random() * 1,
    big: Math.random() < 0.14,
  };
}

function buildMotes() {
  const count = Math.min(56, Math.round((W * H) / 28000));
  motes = Array.from({ length: count }, () => makeMote(true));
}

function resize() {
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  buildMotes();
  if (reduceMotion) drawMotes(0);
}

function drawMote(m, t) {
  const twinkle = 0.7 + Math.sin(t * m.speed + m.phase) * 0.3;
  const offX = pointer.has ? (pointer.x - W / 2) * 0.014 * m.depth : 0;
  const offY = pointer.has ? (pointer.y - H / 2) * 0.014 * m.depth : 0;
  const x = m.x + offX;
  const y = m.y + offY;

  if (m.big) {
    const r = m.r * 7;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255, 222, 160, ${m.alpha * 0.22 * twinkle})`);
    g.addColorStop(1, "rgba(255, 222, 160, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = m.alpha * twinkle;
  ctx.fillStyle = "#ffe6b0";
  ctx.beginPath();
  ctx.arc(x, y, m.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawMotes(t) {
  ctx.clearRect(0, 0, W, H);
  motes.forEach((m) => drawMote(m, t));
}

function stepMotes(t) {
  ctx.clearRect(0, 0, W, H);
  motes.forEach((m) => {
    m.y += m.vy;
    m.sway += m.swaySpeed;
    m.x += m.vx + Math.sin(m.sway) * 0.22;
    if (m.y < -30) Object.assign(m, makeMote(false));
    if (m.x < -30) m.x = W + 20;
    if (m.x > W + 30) m.x = -20;
    drawMote(m, t);
  });
  requestAnimationFrame((now) => stepMotes(now / 1000));
}

if (canvas && ctx) {
  resize();
  window.addEventListener("resize", resize);
  if (!reduceMotion) requestAnimationFrame((now) => stepMotes(now / 1000));
}

/* ============================================================
   3. SPARKS & HEARTS
   ============================================================ */
function burst(x, y, count, chars, sizeMin, sizeMax) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "burst-heart";
    el.textContent = chars[Math.floor(Math.random() * chars.length)];
    el.style.color =
      WARM_COLORS[Math.floor(Math.random() * WARM_COLORS.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 30 + Math.random() * 145;
    el.style.left = x + Math.cos(angle) * dist - 10 + "px";
    el.style.top = y + Math.sin(angle) * dist - 10 + "px";
    el.style.fontSize = sizeMin + Math.random() * (sizeMax - sizeMin) + "px";
    el.style.animationDuration = 1.2 + Math.random() * 1.1 + "s";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }
}

const burstBtn = $("#heartBurstBtn");
if (burstBtn) {
  burstBtn.addEventListener("click", (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 26, HEART_CHARS, 13, 33);
  });
}

document.addEventListener("click", (e) => {
  if (
    Math.random() < 0.3 &&
    !e.target.closest("button, a, .polaroid, .frame")
  ) {
    burst(e.clientX, e.clientY, 3, SPARK_CHARS, 8, 16);
  }
});

/* ============================================================
   4. LIVE COUNTER — since 5 September 2026, 11:34 PM
   ============================================================ */
const START = new Date("2026-09-05T23:34:00+08:00").getTime();
const statEls = $$(".stat__num");
let counterStarted = false;

function elapsed() {
  const seconds = Math.max(0, (Date.now() - START) / 1000);
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor(seconds / 3600),
    minutes: Math.floor(seconds / 60),
    seconds: Math.floor(seconds),
  };
}

function renderCounter(multiplier = 1) {
  const values = elapsed();
  statEls.forEach((el) => {
    const unit = el.dataset.unit;
    const value = Math.floor(values[unit] * multiplier);
    el.textContent = value.toLocaleString("en-US");
  });
}

function startCounter() {
  if (counterStarted || !statEls.length) return;
  counterStarted = true;

  if (reduceMotion) {
    renderCounter();
    setInterval(() => renderCounter(), 1000);
    return;
  }

  const duration = 1400;
  const t0 = performance.now();

  function step(now) {
    const p = Math.min(1, (now - t0) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    renderCounter(eased);
    if (p < 1) requestAnimationFrame(step);
    else setInterval(() => renderCounter(), 1000);
  }

  requestAnimationFrame(step);
}

/* ============================================================
   5. GALLERIES
   ============================================================ */
const EXTENSIONS = ["jpg", "png", "jpeg"];
const galleryItems = [];

const HAS_EXT = /\.(jpe?g|png|webp|gif)$/i;

function fileLabel(base) {
  return HAS_EXT.test(base) ? `assets/${base}` : `assets/${base}.jpg`;
}

function withFallbacks(img, base, onFail) {
  const paths = HAS_EXT.test(base)
    ? [`assets/${base}`]
    : EXTENSIONS.map((e) => `assets/${base}.${e}`);
  let i = 0;

  img.addEventListener("error", () => {
    i++;
    if (i < paths.length) img.src = paths[i];
    else if (onFail) onFail();
  });

  img.addEventListener("load", () => {
    if (img.naturalWidth > 0) img.classList.add("is-loaded");
  });

  img.src = paths[0];
}

/* ---- Month three wall ---- */
const thirdWall = $("#thirdWall");

(CONFIG.thirdPhotos || []).forEach((p, idx) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "polaroid reveal";
  btn.style.transitionDelay = `${Math.min(idx * 60, 420)}ms`;
  btn.innerHTML = `
    <span class="polaroid__wrap">
      <img alt="${p.caption.replace(/"/g, "&quot;")}">
      <span class="polaroid__num">${String(idx + 1).padStart(2, "0")}</span>
      <span class="polaroid__ph">♥<small>${fileLabel(p.file)}</small></span>
    </span>
    <span class="polaroid__cap">${p.caption}</span>
  `;

  const img = btn.querySelector("img");
  withFallbacks(img, p.file, () => btn.classList.add("is-missing"));
  btn.addEventListener("click", () => openLightbox(img, p.caption));
  thirdWall.appendChild(btn);
  galleryItems.push({ img, caption: p.caption });
});

/* ---- Archive filmstrip ---- */
const galleryGrid = $("#galleryGrid");

CONFIG.photos.forEach((p, idx) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "frame reveal";
  btn.style.transitionDelay = `${Math.min(idx * 45, 360)}ms`;
  btn.innerHTML = `
    <span class="frame__wrap">
      <img alt="${p.caption.replace(/"/g, "&quot;")}">
      <span class="frame__num">${String(idx + 1).padStart(2, "0")}</span>
      <span class="frame__ph">♥<small>${fileLabel(p.file)}</small></span>
    </span>
    <span class="frame__cap">${p.caption}</span>
  `;

  const img = btn.querySelector("img");
  withFallbacks(img, p.file, () => btn.classList.add("is-missing"));
  btn.addEventListener("click", () => openLightbox(img, p.caption));
  galleryGrid.appendChild(btn);
  galleryItems.push({ img, caption: p.caption });
});

/* ---- Featured polaroid ---- */
const featuredImg = $(".poster__frame img");
if (featuredImg) withFallbacks(featuredImg, "third19.png");

/* ============================================================
   6. ARCHIVE ARROWS
   ============================================================ */
const strip = $("#galleryGrid");
function scrollStrip(dir) {
  if (!strip) return;
  const card = strip.querySelector(".frame");
  const step = card ? card.getBoundingClientRect().width + 22 : 320;
  strip.scrollBy({
    left: dir * step * 1.6,
    behavior: reduceMotion ? "auto" : "smooth",
  });
}

$("#archivePrev")?.addEventListener("click", () => scrollStrip(-1));
$("#archiveNext")?.addEventListener("click", () => scrollStrip(1));

/* ============================================================
   7. LIGHTBOX
   ============================================================ */
const lightbox = $("#lightbox");
const lightboxImg = $("#lightboxImg");
const lightboxCaption = $("#lightboxCaption");
const lightboxCount = $("#lightboxCount");
const lightboxPrev = $("#lightboxPrev");
const lightboxNext = $("#lightboxNext");
let lbList = [];
let lbIndex = 0;

function showLightboxAt(index) {
  if (!lbList.length) return;
  lbIndex = (index + lbList.length) % lbList.length;
  const item = lbList[lbIndex];
  lightboxImg.src = item.img.currentSrc || item.img.src;
  lightboxImg.alt = item.caption;
  lightboxCaption.textContent = item.caption;
  lightboxCount.textContent = `${lbIndex + 1} / ${lbList.length}`;
  const single = lbList.length < 2;
  lightboxPrev.style.visibility = single ? "hidden" : "visible";
  lightboxNext.style.visibility = single ? "hidden" : "visible";
}

function openLightbox(img, caption) {
  if (!img || !img.classList.contains("is-loaded")) return;
  lbList = galleryItems.filter((item) =>
    item.img.classList.contains("is-loaded"),
  );
  const index = lbList.findIndex((item) => item.img === img);
  if (index < 0) return;

  showLightboxAt(index);
  lightbox.hidden = false;
  requestAnimationFrame(() => lightbox.classList.add("show"));
  document.body.classList.add("is-locked");
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.classList.remove("show");
  document.body.classList.remove("is-locked");
  setTimeout(() => {
    lightbox.hidden = true;
  }, 350);
}

$("#lightboxClose")?.addEventListener("click", closeLightbox);
lightboxPrev?.addEventListener("click", () => showLightboxAt(lbIndex - 1));
lightboxNext?.addEventListener("click", () => showLightboxAt(lbIndex + 1));

lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox || lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showLightboxAt(lbIndex - 1);
  if (e.key === "ArrowRight") showLightboxAt(lbIndex + 1);
});

/* ============================================================
   8. DEEPER LETTER
   ============================================================ */
const deepBtn = $("#deepLetterBtn");
const deepLetter = $("#deepLetter");
const deepLabel = $(".letter__more-label");

if (deepBtn && deepLetter) {
  deepBtn.addEventListener("click", () => {
    const isOpen = !deepLetter.hidden;
    deepLetter.hidden = isOpen;
    deepBtn.classList.toggle("is-open", !isOpen);
    deepBtn.setAttribute("aria-expanded", String(!isOpen));
    if (deepLabel)
      deepLabel.textContent = isOpen
        ? "Read the deeper one"
        : "Hide it for now";

    if (!isOpen) {
      setTimeout(() => {
        deepBtn.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
      }, 100);
    }
  });
}

/* ============================================================
   9. MUSIC — golden hour
   ============================================================ */
const music = $("#bgMusic");
const musicBtn = $("#musicBtn");
const musicTitle = $("#musicTitle");
const musicArtist = $("#musicArtist");
const song = CONFIG.music || {};
let musicOn = false;
const idleArtist = song.artist || "JVKE";

if (musicTitle) musicTitle.textContent = song.title || "golden hour";
if (musicArtist) musicArtist.textContent = idleArtist;
if (music && song.src) music.src = song.src;
if (musicBtn)
  musicBtn.setAttribute("aria-label", `Play ${song.title || "our song"}`);

function setPlaying(on) {
  musicOn = on;
  musicBtn?.classList.toggle("playing", on);
  document.body.classList.toggle("is-playing", on);
  musicBtn?.setAttribute("aria-pressed", String(on));
  musicBtn?.setAttribute(
    "aria-label",
    `${on ? "Pause" : "Play"} ${song.title || "our song"}`,
  );
}

function playMusic() {
  if (!music || !song.src) return;
  music.volume = 0.55;
  music
    .play()
    .then(() => setPlaying(true))
    .catch(() => {});
}

musicBtn?.addEventListener("click", () => {
  if (!music) return;
  if (musicOn) {
    music.pause();
    setPlaying(false);
  } else {
    playMusic();
  }
});

music?.addEventListener("play", () => setPlaying(true));
music?.addEventListener("pause", () => setPlaying(false));
music?.addEventListener("error", () => {
  if (musicArtist) musicArtist.textContent = "Add music.mp3";
  if (musicBtn) {
    musicBtn.style.opacity = "0.6";
    musicBtn.title = "Add your song at assets/music.mp3";
  }
});

/* ============================================================
   10. SCENE — scroll progress, floating hero, dock nav
   ============================================================ */
const nav = $("#nav");
const dockLinks = $$(".dock__link");
const progressBar = $("#progressBar");
const heroHills = $(".hero__hills");
const heroCard = $(".hero__title");
const navSections = ["top", "memories", "third", "letter"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

/* pointer parallax + solar flare */
window.addEventListener(
  "pointermove",
  (e) => {
    if (e.pointerType !== "mouse") return;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.has = true;

    const glow = $("#cursorGlow");
    if (glow) {
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      glow.classList.add("is-on");
    }
    updateScene();
  },
  { passive: true },
);

document.addEventListener("pointerleave", () => {
  pointer.has = false;
  $("#cursorGlow")?.classList.remove("is-on");
});

function setActiveSection() {
  if (!dockLinks.length || !navSections.length) return;
  const line = window.scrollY + window.innerHeight * 0.45;
  let current = navSections[0];
  navSections.forEach((section) => {
    if (section.offsetTop <= line) current = section;
  });
  dockLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.section === current.id);
  });
}

if (nav) {
  dockLinks.forEach((link) => {
    link.addEventListener("click", () => {
      dockLinks.forEach((l) => l.classList.remove("is-active"));
      link.classList.add("is-active");
    });
  });
}

let lastScrollY = window.scrollY;
let ticking = false;

function updateScene() {
  const y = window.scrollY;
  const vh = window.innerHeight || 1;

  /* the hero sinks gently as the evening light moves on */
  if (!reduceMotion) {
    const p = Math.min(1, y / vh);
    if (heroCard) {
      heroCard.style.transform = `translateY(${(p * 30).toFixed(1)}px)`;
    }
    if (heroHills) {
      heroHills.style.transform = `translateY(${(p * 26).toFixed(1)}px)`;
    }
  }

  if (progressBar) {
    const max = document.documentElement.scrollHeight - vh;
    const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    progressBar.style.transform = `scaleX(${p})`;
  }
}

function onScroll() {
  const y = window.scrollY;
  const delta = y - lastScrollY;
  if (nav) {
    if (y > 420 && delta > 4) nav.classList.add("is-hidden");
    else if (delta < -4 || y <= 420) nav.classList.remove("is-hidden");
  }
  lastScrollY = y;

  setActiveSection();
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(() => {
      updateScene();
      ticking = false;
    });
  }
}

updateScene();
setActiveSection();
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", updateScene);

/* ============================================================
   11. SCROLL REVEAL
   ============================================================ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
);

function observeReveals() {
  const params = new URLSearchParams(window.location.search);
  const revealAll = params.has("still");
  if (revealAll) {
    document.body.classList.add("no-motion");
    document.documentElement.style.scrollBehavior = "auto";
    const target = params.get("at");
    if (target) {
      requestAnimationFrame(() => {
        const el = document.getElementById(target);
        if (!el) return;
        const y = el.getBoundingClientRect().top + window.scrollY - 90;
        document.body.style.marginTop = `-${y}px`;
      });
    }
  }
  $$(".reveal").forEach((el) => {
    if (revealAll) el.classList.add("visible");
    else revealObserver.observe(el);
  });
}

observeReveals();

/* ============================================================
   12. COUNTER TRIGGER
   ============================================================ */
const numbersSection = $("#numbers");
if (numbersSection) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startCounter();
          counterObserver.disconnect();
        }
      });
    },
    { threshold: 0.3 },
  );
  counterObserver.observe(numbersSection);
}

/* ============================================================
   13. LIGHT-LEAK HOVER + TILT
   ============================================================ */
$$(".polaroid, .frame, .poster").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = card.getBoundingClientRect();
    card.style.setProperty(
      "--mx",
      `${((e.clientX - r.left) / r.width) * 100}%`,
    );
    card.style.setProperty(
      "--my",
      `${((e.clientY - r.top) / r.height) * 100}%`,
    );
  });
});

if (finePointer && !reduceMotion) {
  $$(".tilt").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotate(1.4deg) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });
}
