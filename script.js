// ==========================================
// सारी सेटिंग्स (Sonali (Duggu) & Harsh Singh)
// ==========================================
const CONFIG = {
  pin: "2419",
  recipient: "Sonali (Duggu)",
  sender: "Harsh Singh",
  occasion: "HAPPY BIRTHDAY",
  headline: "I Love You and Happy Birthday My Dear Duggu!",
  birthDate: "2026-12-19",
  startDate: "2025-11-12",
  cupidSecret: "Shot straight through my heart — forever yours, Duggu! 💘",
  puzzleSecret: "You always complete my world. Happy Birthday Duggu! 🎉",
  letter: "हर दिन तुम्हारे साथ बिताना मेरी सबसे अच्छी याद है, डुग्गू। चाहे कैसी भी परिस्थिति हो, हम हमेशा साथ रहेंगे। जन्मदिन की ढेर सारी शुभकामनाएँ!",
  promises: [
    "Choose you again, every ordinary morning",
    "Never go to bed angry",
    "Pick you first. Every time.",
    "Hold your hand in every crowd",
    "Hamesha sath rehna, chahe situation kaisi bhi ho ❤️"
  ],
  photos: [
    { src: "./images/image%201.jpeg", caption: "My favorite memory" },
    { src: "./images/image%202.jpeg", caption: "Always smiling with you" },
    { src: "./images/image%203.jpeg", caption: "Together forever" },
    { src: "./images/image%204.jpeg", caption: "My whole world" }
  ]
};

// ==========================================
// PIN (2419) LOCK & DOUBLE DOOR OPEN
// ==========================================
const lockScreen = document.getElementById("lockScreen");
const pinInput = document.getElementById("pinInput");
const unlockBtn = document.getElementById("unlockBtn");
const pinError = document.getElementById("pinError");

const bgMusic = document.getElementById("bgMusic");
const voiceNote = document.getElementById("voiceNote");
const musicToggle = document.getElementById("musicToggle");

function tryUnlock() {
  if (pinInput.value.trim() === CONFIG.pin) {
    pinError.textContent = "";
    lockScreen.classList.add("open");
    bgMusic.play().then(() => {
      musicToggle.textContent = "⏸ Pause Song";
    }).catch(() => {});
    setTimeout(() => {
      lockScreen.style.display = "none";
    }, 980);
  } else {
    pinError.textContent = "गलत PIN! फिर से कोशिश करो।";
    pinInput.value = "";
  }
}

unlockBtn.addEventListener("click", tryUnlock);
pinInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") tryUnlock();
});

// ==========================================
// PAGE NAVIGATION
// ==========================================
let currentPage = 0;
const pages = document.querySelectorAll(".page");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageIndicator = document.getElementById("pageIndicator");

function goToPage(index) {
  if (index < 0 || index >= pages.length) return;
  pages[currentPage].classList.remove("active");
  currentPage = index;
  pages[currentPage].classList.add("active");
  prevBtn.disabled = currentPage === 0;
  nextBtn.disabled = currentPage === pages.length - 1;
  pageIndicator.textContent = `Page ${currentPage + 1} / ${pages.length}`;
}

prevBtn.addEventListener("click", () => goToPage(currentPage - 1));
nextBtn.addEventListener("click", () => goToPage(currentPage + 1));

// Apply CONFIG text
document.getElementById("coupleNames").textContent = `${CONFIG.recipient} & ${CONFIG.sender}`;
document.getElementById("occasionText").textContent = CONFIG.occasion;
document.getElementById("headlineText").textContent = CONFIG.headline;
document.getElementById("senderName").textContent = CONFIG.sender;
document.getElementById("cupidSecret").textContent = CONFIG.cupidSecret;
document.getElementById("puzzleSecret").textContent = CONFIG.puzzleSecret;
document.getElementById("letterText").textContent = CONFIG.letter;

// ==========================================
// SELECTABLE PROMISES CHECKLIST
// ==========================================
const promisesList = document.getElementById("promisesList");
const promiseCount = document.getElementById("promiseCount");
const promiseDoneBox = document.getElementById("promiseDoneBox");

function updatePromiseCounter() {
  const total = CONFIG.promises.length;
  const checked = promisesList.querySelectorAll("input:checked").length;
  promiseCount.textContent = `${checked} / ${total}`;
  promiseDoneBox.classList.toggle("hidden", checked < total);
}

CONFIG.promises.forEach((text) => {
  const label = document.createElement("label");
  label.className = "promise-item";
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  const span = document.createElement("span");
  span.textContent = text;

  checkbox.addEventListener("change", () => {
    label.classList.toggle("checked", checkbox.checked);
    updatePromiseCounter();
  });

  label.appendChild(checkbox);
  label.appendChild(span);
  promisesList.appendChild(label);
});
updatePromiseCounter();

// ==========================================
// BACKGROUND MUSIC + VOICE NOTE AUTO-DUCKING
// ==========================================
const voicePlayBtn = document.getElementById("voicePlayBtn");
const voiceProgress = document.getElementById("voiceProgress");
const voiceTime = document.getElementById("voiceTime");
const audioStatus = document.getElementById("audioStatus");

const NORMAL_VOLUME = 0.7;
const DUCKED_VOLUME = 0.08;
bgMusic.volume = NORMAL_VOLUME;

function fadeVolume(audioEl, targetVolume) {
  clearInterval(audioEl._fadeTimer);
  audioEl._fadeTimer = setInterval(() => {
    const diff = targetVolume - audioEl.volume;
    if (Math.abs(diff) < 0.03) {
      audioEl.volume = targetVolume;
      clearInterval(audioEl._fadeTimer);
    } else {
      audioEl.volume = Math.max(0, Math.min(1, audioEl.volume + diff * 0.25));
    }
  }, 50);
}

function toggleBgMusic() {
  if (bgMusic.paused) {
    bgMusic.play().then(() => {
      musicToggle.textContent = "⏸ Pause Song";
    }).catch(() => {
      audioStatus.textContent = "गाना नहीं चल रहा? audio/gana.mpeg को .mp3 बनाकर देखें।";
    });
  } else {
    bgMusic.pause();
    musicToggle.textContent = "🎵 Play Song";
  }
}

musicToggle.addEventListener("click", toggleBgMusic);

function openBook() {
  if (bgMusic.paused) toggleBgMusic();
  goToPage(1);
}

voicePlayBtn.addEventListener("click", () => {
  if (voiceNote.paused) {
    voiceNote.play().then(() => {
      audioStatus.textContent = "";
    }).catch(() => {
      audioStatus.textContent = "वॉइस नोट नहीं चल पाया—audio/sound.mp4 चेक करें।";
    });
  } else {
    voiceNote.pause();
  }
});

voiceNote.addEventListener("play", () => {
  voicePlayBtn.textContent = "⏸ Pause Voice Note";
  if (!bgMusic.paused) fadeVolume(bgMusic, DUCKED_VOLUME);
});

voiceNote.addEventListener("pause", () => {
  voicePlayBtn.textContent = "▶ Play Voice Note";
  if (!bgMusic.paused) fadeVolume(bgMusic, NORMAL_VOLUME);
});

voiceNote.addEventListener("ended", () => {
  voicePlayBtn.textContent = "▶ Play Voice Note";
  voiceProgress.style.width = "0%";
  if (!bgMusic.paused) fadeVolume(bgMusic, NORMAL_VOLUME);
});

function formatSec(sec) {
  if (!isFinite(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

voiceNote.addEventListener("timeupdate", () => {
  const pct = voiceNote.duration ? (voiceNote.currentTime / voiceNote.duration) * 100 : 0;
  voiceProgress.style.width = `${pct}%`;
  voiceTime.textContent = `${formatSec(voiceNote.currentTime)} / ${formatSec(voiceNote.duration)}`;
});

// ==========================================
// COUNTDOWN TIMERS
// ==========================================
function updateTimers() {
  const now = new Date();
  const bday = new Date(`${CONFIG.birthDate}T00:00:00`);
  const diffB = bday - now;
  if (diffB > 0) {
    const d = Math.floor(diffB / 86400000);
    const h = Math.floor((diffB / 3600000) % 24);
    const m = Math.floor((diffB / 60000) % 60);
    const s = Math.floor((diffB / 1000) % 60);
    document.getElementById("bdayTimer").textContent = `${d}d : ${h}h : ${m}m : ${s}s`;
  } else {
    document.getElementById("bdayTimer").textContent = "It's Birthday Time! 🎉";
  }

  const start = new Date(`${CONFIG.startDate}T00:00:00`);
  const diffT = Math.max(0, now - start);
  const totalDays = Math.floor(diffT / 86400000);
  const years = Math.floor(totalDays / 365);
  const months = Math.floor((totalDays % 365) / 30);
  const days = (totalDays % 365) % 30;
  document.getElementById("togetherTimer").textContent = `${years}y : ${months}m : ${days}d`;
}
updateTimers();
setInterval(updateTimers, 1000);

// ==========================================
// BOW & ARROW ANIMATION
// ==========================================
document.getElementById("shootBtn").addEventListener("click", () => {
  const arrow = document.getElementById("cupidArrow");
  const heart = document.getElementById("targetHeart");
  const secret = document.getElementById("cupidSecret");

  arrow.classList.remove("shoot");
  heart.classList.remove("hit");
  void arrow.offsetWidth;

  arrow.classList.add("shoot");
  setTimeout(() => {
    heart.classList.add("hit");
    secret.classList.remove("hidden");
  }, 700);
});

// ==========================================
// 3x3 PHOTO PUZZLE (uses image 1.jpeg)
// ==========================================
const puzzleGrid = document.getElementById("puzzleGrid");
const puzzleSecret = document.getElementById("puzzleSecret");
let tiles = [0, 1, 2, 3, 4, 5, 6, 7, 8];
let selectedIdx = null;

function shuffleTiles() {
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  puzzleSecret.classList.add("hidden");
  selectedIdx = null;
  renderPuzzle();
}

function renderPuzzle() {
  puzzleGrid.innerHTML = "";
  const imgUrl = CONFIG.photos[0].src;

  tiles.forEach((pieceNum, idx) => {
    const div = document.createElement("div");
    div.className = "puzzle-tile" + (selectedIdx === idx ? " selected" : "");
    const col = pieceNum % 3;
    const row = Math.floor(pieceNum / 3);
    div.style.backgroundImage = `url("${imgUrl}")`;
    div.style.backgroundPosition = `${col * 50}% ${row * 50}%`;

    div.addEventListener("click", () => {
      if (selectedIdx === null) {
        selectedIdx = idx;
      } else if (selectedIdx === idx) {
        selectedIdx = null;
      } else {
        [tiles[selectedIdx], tiles[idx]] = [tiles[idx], tiles[selectedIdx]];
        selectedIdx = null;
        if (tiles.every((v, i) => v === i)) {
          puzzleSecret.classList.remove("hidden");
        }
      }
      renderPuzzle();
    });
    puzzleGrid.appendChild(div);
  });
}

document.getElementById("shuffleBtn").addEventListener("click", shuffleTiles);
shuffleTiles();

// ==========================================
// PHOTO GALLERY (All 4 images)
// ==========================================
const gallery = document.getElementById("photoGallery");
CONFIG.photos.forEach((p) => {
  const card = document.createElement("div");
  card.className = "photo-card";
  card.innerHTML = `<img src="${p.src}" alt="${p.caption}"><p>${p.caption}</p>`;
  gallery.appendChild(card);
});

goToPage(0);
