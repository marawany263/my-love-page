const COUNTER_STORAGE_KEY = "lovePageCounterStartDate-v3";

function getCounterStartDate() {
  const initialOffset = (((5 * 24 + 5) * 60 + 4) * 60 + 35) * 1000;

  try {
    localStorage.removeItem("lovePageCounterStartDate");
    localStorage.removeItem("lovePageCounterStartDate-v2");
    const savedStartDate = localStorage.getItem(COUNTER_STORAGE_KEY);
    if (savedStartDate && !Number.isNaN(new Date(savedStartDate).getTime())) {
      return savedStartDate;
    }

    const startDate = new Date(Date.now() - initialOffset).toISOString();
    localStorage.setItem(COUNTER_STORAGE_KEY, startDate);
    return startDate;
  } catch (error) {
    console.warn("تعذر حفظ وقت بداية العداد:", error);
    return new Date(Date.now() - initialOffset).toISOString();
  }
}

const CONFIG = {
  startDate: getCounterStartDate(),
  promises: [
    "أوعدك أفضل جنبك وأكون سندك في كل وقت.",
    "أوعدك أفضل أختارك كل يوم وأفضل أحاول أخلي أيامك أحلى.",
    "أوعدك إن كل سنة جديدة نعيشها سوا تكون أحلى من اللي قبلها."
  ],
  gifts: [
    "يمكن مش بعرف أعبّر دايمًا بالكلام، بس وجودك في حياتي هو أكتر حاجة مخليني مطمئن ومبسوط كل يوم ❤️",
    "ضحكتك عندي بالدنيا كلها، وأحلى لحظة في يومي هي اللحظة اللي بشوفك فيها مبسوطة ومرتاحة 🥰",
    "لو الزمن رجع بيا ألف مرة، هختارك إنتِ تاني وتالت من غير لحظة تفكير... بحبك ❤️"
  ],
  slides: [
    { src: "assets/images/photo1.jpg", caption: "حتى لو بينا مسافات... قلبي دايمًا معاكي وقريب منك ❤️" },
    { src: "assets/images/photo2.jpg", caption: "عايزك ليا لوحدي... إنتِ أجمل اختيار اخترته في حياتي 🤍" }
  ],
  videos: [
    // { src: "assets/videos/clip1.mp4" }
  ],
  finalLetter:
    "يا ملك... يمكن الكلام عمره ما هيكفي يوصف قد إيه وجودك معايا مخلي الدنيا ليها طعم تاني، بس أنا بحبك أوي ومن كل قلبي. فرحان ومبسوط أوي إني داخل السنة الجديدة 2027 وأجمل وأحن واحدة عرفتها في حياتي كلها."
};

const introScreen = document.getElementById("intro-screen");
const heroScreen = document.getElementById("hero-screen");
const mainScreen = document.getElementById("main-screen");
const giftsScreen = document.getElementById("gifts-screen");
const startIntro = document.getElementById("start-intro");
const revealWrap = document.getElementById("reveal-wrap");
const progressBar = document.getElementById("reading-progress-bar");
const backgroundMusic = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");

async function playMusic() {
  if (!backgroundMusic) return;
  backgroundMusic.muted = false;
  try {
    await backgroundMusic.play();
    if (musicToggle) {
      musicToggle.textContent = "🔊";
      musicToggle.setAttribute("aria-label", "إيقاف الأغنية");
    }
  } catch (error) {
    console.warn("لم يتم تشغيل الأغنية تلقائيًا:", error);
  }
}

if (backgroundMusic) {
  backgroundMusic.play().catch(() => {});
}

const startMusicOnce = () => {
  playMusic();
  document.removeEventListener("pointerdown", startMusicOnce, true);
  document.removeEventListener("keydown", startMusicOnce, true);
};

document.addEventListener("pointerdown", startMusicOnce, true);
document.addEventListener("keydown", startMusicOnce, true);

musicToggle?.addEventListener("click", async () => {
  if (!backgroundMusic) return;
  if (backgroundMusic.paused) {
    await playMusic();
  } else {
    backgroundMusic.pause();
    musicToggle.textContent = "🔇";
    musicToggle.setAttribute("aria-label", "تشغيل الأغنية");
  }
});

/* ===== الألعاب النارية في شاشة 2027 ===== */
const fwCanvas = document.getElementById("fireworks-canvas");
const fwCtx = fwCanvas ? fwCanvas.getContext("2d") : null;
let sparks = [];
let fwTimer = 0;

function resizeFireworks() {
  if (!fwCanvas || !heroScreen) return;
  fwCanvas.width = heroScreen.clientWidth || window.innerWidth;
  fwCanvas.height = heroScreen.clientHeight || window.innerHeight;
}
window.addEventListener("resize", resizeFireworks);

function addBurstAt(x, y, count = 36, speedMax = 3.5) {
  if (!fwCanvas) return;
  const palette = ["#ffd166", "#ff4d8d", "#ff9ebb", "#c084fc", "#67e8f9"];
  const color = palette[Math.floor(Math.random() * palette.length)];

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = Math.random() * speedMax + 1.4;
    sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color
    });
  }
}

function spawnBurst() {
  if (!fwCanvas) return;
  const x = Math.random() * fwCanvas.width * 0.8 + fwCanvas.width * 0.1;
  const y = Math.random() * fwCanvas.height * 0.45 + fwCanvas.height * 0.08;
  addBurstAt(x, y, 36, 3.5);
}

function loopFireworks() {
  if (fwCtx && heroScreen && heroScreen.classList.contains("active")) {
    fwCtx.fillStyle = "rgba(18, 9, 23, 0.22)";
    fwCtx.fillRect(0, 0, fwCanvas.width, fwCanvas.height);

    fwTimer++;
    if (fwTimer % 36 === 0) spawnBurst();

    sparks = sparks.filter((p) => p.alpha > 0.03);
    for (const p of sparks) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      p.alpha *= 0.965;

      fwCtx.globalAlpha = p.alpha;
      fwCtx.fillStyle = p.color;
      fwCtx.beginPath();
      fwCtx.arc(p.x, p.y, 2.3, 0, Math.PI * 2);
      fwCtx.fill();
    }
    fwCtx.globalAlpha = 1;
  }
  requestAnimationFrame(loopFireworks);
}
resizeFireworks();
loopFireworks();

heroScreen?.addEventListener("pointerdown", (e) => {
  if (e.target.closest("button") || !fwCanvas) return;
  const rect = fwCanvas.getBoundingClientRect();
  addBurstAt(e.clientX - rect.left, e.clientY - rect.top, 42, 4.2);
});

/* ===== التنقل بين الشاشات ===== */
function showScreen(target) {
  if (!target) return;
  [introScreen, heroScreen, mainScreen, giftsScreen].forEach((s) => {
    if (s) s.classList.remove("active");
  });
  target.classList.add("active");
  if (target === heroScreen) resizeFireworks();
  if (progressBar && target !== mainScreen) progressBar.style.width = "0%";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

startIntro?.addEventListener("click", () => {
  playMusic();
  revealWrap?.classList.remove("hidden");
  setTimeout(() => showScreen(heroScreen), 1800);
});

startIntro?.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    startIntro.click();
  }
});

document.getElementById("enter-btn")?.addEventListener("click", () => showScreen(mainScreen));
document.getElementById("back-to-hero")?.addEventListener("click", () => showScreen(heroScreen));
document.getElementById("open-gifts-btn")?.addEventListener("click", () => showScreen(giftsScreen));
document.getElementById("back-to-main")?.addEventListener("click", () => showScreen(mainScreen));

// الوعود
const promisesList = document.getElementById("promises-list");
CONFIG.promises.forEach((text) => {
  const div = document.createElement("div");
  div.className = "note-box";
  div.textContent = text;
  promisesList?.appendChild(div);
});

// صناديق الهدايا (عداد + فتح + نسخ)
const giftsList = document.getElementById("gifts-list");
const giftsProgressEl = document.getElementById("gifts-progress");
let openedCount = 0;

function updateGiftsProgress() {
  if (giftsProgressEl) {
    giftsProgressEl.textContent = `تم فتح ${openedCount} من ${CONFIG.gifts.length} رسائل`;
  }
}

updateGiftsProgress();
CONFIG.gifts.forEach((msg) => {
  const box = document.createElement("div");
  box.className = "gift-box";
  box.textContent = "🎁 دوسي لفتح الرسالة";

  box.addEventListener("click", () => {
    if (box.classList.contains("opened")) return;
    box.classList.add("opened");
    openedCount++;
    updateGiftsProgress();

    const textDiv = document.createElement("div");
    textDiv.textContent = msg;

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "copy-btn";
    copyBtn.textContent = "نسخ الرسالة 📋";
    copyBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      navigator.clipboard?.writeText(msg);
      copyBtn.textContent = "تم النسخ ✓";
    });

    box.textContent = "";
    box.appendChild(textDiv);
    box.appendChild(copyBtn);
  });

  giftsList?.appendChild(box);
});

// الكاروسيل
let slideIndex = 0;
const imgEl = document.getElementById("carousel-img");
const capEl = document.getElementById("carousel-caption");
const indEl = document.getElementById("slide-indicator");

function renderSlide() {
  const item = CONFIG.slides[slideIndex];
  if (!item || !imgEl) return;
  imgEl.src = item.src;
  if (capEl) capEl.textContent = item.caption;
  if (indEl) indEl.textContent = `${slideIndex + 1} / ${CONFIG.slides.length}`;
}

document.getElementById("prev-slide")?.addEventListener("click", () => {
  slideIndex = (slideIndex - 1 + CONFIG.slides.length) % CONFIG.slides.length;
  renderSlide();
});

document.getElementById("next-slide")?.addEventListener("click", () => {
  slideIndex = (slideIndex + 1) % CONFIG.slides.length;
  renderSlide();
});

renderSlide();

// سحب الكاروسيل باللمس
let touchStartX = 0;
imgEl?.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].clientX;
  },
  { passive: true }
);

imgEl?.addEventListener(
  "touchend",
  (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) < 40) return;
    slideIndex =
      diff > 0
        ? (slideIndex - 1 + CONFIG.slides.length) % CONFIG.slides.length
        : (slideIndex + 1) % CONFIG.slides.length;
    renderSlide();
  },
  { passive: true }
);

// الفيديوهات
const videosList = document.getElementById("videos-list");
CONFIG.videos.forEach((v) => {
  const video = document.createElement("video");
  video.src = v.src;
  video.controls = true;
  video.playsInline = true;
  videosList?.appendChild(video);
});

// الرسالة الأخيرة
const finalLetterEl = document.getElementById("final-letter");
if (finalLetterEl) finalLetterEl.textContent = CONFIG.finalLetter;

// العداد المباشر
function updateCounter() {
  const start = new Date(CONFIG.startDate);
  const now = new Date();
  const diff = Math.max(0, now - start);

  const totalSeconds = Math.floor(diff / 1000);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const totalHours = Math.floor(totalMinutes / 60);
  const hours = totalHours % 24;
  const totalDays = Math.floor(totalHours / 24);
  const years = Math.floor(totalDays / 365);
  const months = Math.floor((totalDays % 365) / 30);
  const days = (totalDays % 365) % 30;

  document.getElementById("years").textContent = years;
  document.getElementById("months").textContent = months;
  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

updateCounter();
setInterval(updateCounter, 1000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) updateCounter();
});
window.addEventListener("focus", updateCounter);

/* ===== قلوب ولمعة خلفية الصفحتين ===== */
(function initFloatingHearts() {
  const layerIds = ["hearts-layer", "gifts-hearts-layer"];
  const colors = [
    "rgba(255, 143, 182, 0.85)",
    "rgba(255, 182, 209, 0.9)",
    "rgba(244, 114, 182, 0.72)",
    "rgba(255, 255, 255, 0.82)"
  ];

  layerIds.forEach((id) => {
    const layer = document.getElementById(id);
    if (!layer) return;

    for (let i = 0; i < 22; i++) {
      const heart = document.createElement("span");
      heart.className = "floating-heart";
      const size = 10 + Math.random() * 18;
      const duration = 9 + Math.random() * 9;
      const delay = -(Math.random() * duration);

      heart.style.width = `${size}px`;
      heart.style.height = `${size}px`;
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.background = colors[i % colors.length];
      heart.style.animationDuration = `${duration}s`;
      heart.style.animationDelay = `${delay}s`;
      heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 70}px`);
      heart.style.setProperty("--heart-opacity", (0.35 + Math.random() * 0.45).toFixed(2));
      layer.appendChild(heart);
    }

    for (let i = 0; i < 26; i++) {
      const dot = document.createElement("span");
      dot.className = "sparkle-dot";
      const size = 2 + Math.random() * 3.5;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.animationDuration = `${2.2 + Math.random() * 3}s`;
      dot.style.animationDelay = `${-(Math.random() * 4)}s`;
      layer.appendChild(dot);
    }
  });
})();

/* ===== شريط تقدم القراءة + قلوب عند اللمس ===== */
window.addEventListener(
  "scroll",
  () => {
    if (!progressBar || !mainScreen?.classList.contains("active")) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  },
  { passive: true }
);

giftsScreen?.addEventListener("pointerdown", (e) => {
  if (e.target.closest("button")) return;
  const heart = document.createElement("span");
  heart.className = "tap-heart";
  heart.textContent = ["💖", "💗", "✨", "🫶"][Math.floor(Math.random() * 4)];
  heart.style.left = `${e.clientX}px`;
  heart.style.top = `${e.clientY}px`;
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 850);
});