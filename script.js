const PASSCODE = '1999';
const BIRTH_YEAR = 1999;
const BIRTH_MONTH = 12; // December
const BIRTH_DAY = 19;

const LETTER_MESSAGE = `Dear Surya, ❤️

Happiest Birthday da! 🥺❤️

I don't know how to put everything into words, but I genuinely wish you nothing but the best in life.

May you achieve everything you've ever dreamt of. May you always find happiness, peace and success in whatever you do. Even on your toughest days, I hope life gives you enough reasons to smile.

I don't know what tomorrow holds, but one thing I know is that I'll always wish good things for you. No matter how life changes or where we end up, I'll always be happy to see you doing well.

And you know what? Among all the contacts in my phone, you'll always be the one and only Surya. 🥺❤️

Stay happy, stay blessed and never stop being yourself.

With lots of love,
Dharani`;

const lockScreen = document.getElementById('lock-screen');
const lockCard = lockScreen ? lockScreen.querySelector('.lock-card') : null;
const lockAvatar = document.getElementById('lock-avatar');
const lockPeek = document.getElementById('lock-peek');
const pinDots = document.querySelectorAll('.pin-dot');
const keyButtons = document.querySelectorAll('.key-btn');

const specialDayScreen = document.getElementById('special-day-screen');
const startMailBtn = document.getElementById('start-mail-btn');
const ageYearsEl = document.getElementById('age-years');
const ageMonthsEl = document.getElementById('age-months');
const ageDaysEl = document.getElementById('age-days');

const openingScreen = document.getElementById('opening-screen');
const openBtn = document.getElementById('open-btn');
const birthdayScreen = document.getElementById('birthday-screen');

const pages = document.querySelectorAll('.page');
const dots = document.querySelectorAll('.dot');

const candles = document.querySelectorAll('.candle');
const candleStatus = document.getElementById('candle-status');

const giftCards = document.querySelectorAll('.gift-card');
const panelLetter = document.getElementById('gift-panel-letter');
const panelCarousel = document.getElementById('gift-panel-carousel');
const panelBouquet = document.getElementById('gift-panel-bouquet');
const typewriterEl = document.getElementById('typewriter-text');
const bouquetPhotoFrame = document.getElementById('bouquet-photo-frame');
let bouquetPhotoTimer = null;

function scheduleBouquetPhotoHide() {
  if (bouquetPhotoTimer) clearTimeout(bouquetPhotoTimer);
  if (!bouquetPhotoFrame) return;

  bouquetPhotoFrame.style.display = '';
  bouquetPhotoFrame.style.opacity = '1';
  bouquetPhotoFrame.style.transition = 'opacity 0.4s ease';

  bouquetPhotoTimer = setTimeout(() => {
    bouquetPhotoFrame.style.opacity = '0';
    setTimeout(() => {
      bouquetPhotoFrame.style.display = 'none';
    }, 400);
  }, 5000);
}
const bgm = document.getElementById('bgm');
const musicToggle = document.getElementById('music-toggle');

let enteredPin = '';
let typewriterTimer = null;

function burstConfetti(count = 100) {
  if (typeof confetti !== 'function') return;
  confetti({
    particleCount: count,
    spread: 75,
    origin: { y: 0.6 },
    colors: ['#ff8a80', '#ffffff', '#ffd54f', '#80d8ff']
  });
}

/* Background Audio */
if (bgm) bgm.volume = 0.25;

function playBgm() {
  if (!bgm) return;
  bgm.play().then(() => {
    if (musicToggle) musicToggle.textContent = '🎵';
  }).catch(() => {});
}

musicToggle?.addEventListener('click', () => {
  if (!bgm) return;
  if (bgm.paused) {
    playBgm();
  } else {
    bgm.pause();
    musicToggle.textContent = '🔇';
  }
});

/* Age Counter (19/12/1999) */
function updateAgeCounter() {
  const now = new Date();
  let years = now.getFullYear() - BIRTH_YEAR;
  let months = now.getMonth() + 1 - BIRTH_MONTH;
  let days = now.getDate() - BIRTH_DAY;

  if (days < 0) {
    const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  if (ageYearsEl) ageYearsEl.textContent = Math.max(0, years);
  if (ageMonthsEl) ageMonthsEl.textContent = Math.max(0, months);
  if (ageDaysEl) ageDaysEl.textContent = Math.max(0, days);
}

updateAgeCounter();

/* Lock Screen */
function renderPinDots() {
  pinDots.forEach((dot, idx) => {
    dot.classList.toggle('filled', idx < enteredPin.length);
  });
}

function showSpecialDay() {
  updateAgeCounter();
  lockScreen?.classList.remove('active');
  lockScreen?.classList.add('hidden');
  setTimeout(() => {
    specialDayScreen?.classList.remove('hidden');
    specialDayScreen?.classList.add('active');
  }, 350);
}

function handleKeyPress(key) {
  playBgm();

  if (key === 'clear') {
    enteredPin = '';
    if (lockPeek) lockPeek.textContent = '';
    renderPinDots();
    return;
  }

  if (key === 'back') {
    enteredPin = enteredPin.slice(0, -1);
    renderPinDots();
    return;
  }

  if (enteredPin.length >= 4) return;
  enteredPin += key;
  renderPinDots();

  if (enteredPin.length === 4) {
    if (enteredPin === PASSCODE) {
      burstConfetti(70);
      setTimeout(showSpecialDay, 220);
    } else {
      if (lockPeek) lockPeek.textContent = 'Not quite — try again!';
      lockCard?.classList.remove('shake');
      if (lockCard) void lockCard.offsetWidth;
      lockCard?.classList.add('shake');
      setTimeout(() => {
        enteredPin = '';
        renderPinDots();
      }, 320);
    }
  }
}

keyButtons.forEach((btn) => {
  btn.addEventListener('click', () => handleKeyPress(btn.dataset.key));
});

lockAvatar?.addEventListener('click', () => {
  if (lockPeek) lockPeek.textContent = 'Psst: 19xx — 90s throwback!';
});

/* Special Day -> Envelope */
startMailBtn?.addEventListener('click', () => {
  playBgm();
  burstConfetti(80);
  specialDayScreen?.classList.remove('active');
  specialDayScreen?.classList.add('hidden');
  setTimeout(() => {
    openingScreen?.classList.remove('hidden');
    openingScreen?.classList.add('active');
  }, 350);
});

/* Page Navigation */
function goToPage(index) {
  pages.forEach((p, i) => p.classList.toggle('active', i === index));
  dots.forEach((d, i) => d.classList.toggle('active', i === index));
}

function openMail() {
  playBgm();
  burstConfetti(100);
  goToPage(0);

  openingScreen?.classList.remove('active');
  openingScreen?.classList.add('hidden');

  setTimeout(() => {
    birthdayScreen?.classList.remove('hidden');
    birthdayScreen?.classList.add('active');
    document.body.style.overflow = 'auto';
  }, 450);
}

openBtn?.addEventListener('click', openMail);
openBtn?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') openMail();
});

document.querySelectorAll('[data-next]').forEach((btn) => {
  btn.addEventListener('click', () => goToPage(Number(btn.dataset.next)));
});

dots.forEach((dot) => {
  dot.addEventListener('click', () => goToPage(Number(dot.dataset.go)));
});

/* Page 1: Cake Candles */
candles.forEach((candle) => {
  candle.addEventListener('click', () => {
    candle.classList.toggle('blown');
    const remaining = document.querySelectorAll('.candle:not(.blown)').length;
    if (remaining === 0) {
      if (candleStatus) candleStatus.textContent = 'Wish made! 🎉 All candles blown out!';
      burstConfetti(140);
    } else if (candleStatus) {
      candleStatus.textContent = `Tap each flame to blow out the candles (${remaining} left)`;
    }
  });
});

/* Typewriter Letter */
function startTypewriter() {
  if (!typewriterEl) return;
  if (typewriterTimer) clearInterval(typewriterTimer);
  typewriterEl.textContent = '';
  let idx = 0;

  typewriterTimer = setInterval(() => {
    typewriterEl.textContent += LETTER_MESSAGE.charAt(idx);
    idx += 1;
    if (idx >= LETTER_MESSAGE.length) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }
  }, 26);
}

/* 3D 5-Photo Carousel */
const carousel3d = document.getElementById('carousel-3d');
const carousel3dWrap = document.getElementById('carousel-3d-wrap');
const cards3d = carousel3d ? Array.from(carousel3d.querySelectorAll('.card-3d')) : [];
const prev3dBtn = document.getElementById('prev-3d');
const next3dBtn = document.getElementById('next-3d');

const TOTAL_CARDS = cards3d.length || 5;
const ANGLE_STEP = 360 / TOTAL_CARDS;
const RADIUS = 195;
let current3dIndex = 0;
let autoRotateTimer = null;

function layout3dCards() {
  cards3d.forEach((card, i) => {
    card.style.transform = `rotateY(${i * ANGLE_STEP}deg) translateZ(${RADIUS}px)`;
  });
}

function render3dCarousel() {
  if (!carousel3d) return;
  carousel3d.style.transform = `rotateY(${-current3dIndex * ANGLE_STEP}deg)`;
}

function step3dCarousel(delta = 1) {
  current3dIndex = (current3dIndex + delta + TOTAL_CARDS) % TOTAL_CARDS;
  render3dCarousel();
}

function stopAutoRotate3d() {
  if (autoRotateTimer) {
    clearInterval(autoRotateTimer);
    autoRotateTimer = null;
  }
}

function startAutoRotate3d() {
  stopAutoRotate3d();
  autoRotateTimer = setInterval(() => step3dCarousel(1), 2000);
}

if (carousel3d && cards3d.length) {
  layout3dCards();
  render3dCarousel();

  prev3dBtn?.addEventListener('click', () => {
    step3dCarousel(-1);
    startAutoRotate3d();
  });

  next3dBtn?.addEventListener('click', () => {
    step3dCarousel(1);
    startAutoRotate3d();
  });

  carousel3dWrap?.addEventListener('pointerenter', stopAutoRotate3d);
  carousel3dWrap?.addEventListener('pointerleave', startAutoRotate3d);
  carousel3dWrap?.addEventListener('touchstart', stopAutoRotate3d, { passive: true });
  carousel3dWrap?.addEventListener('touchend', startAutoRotate3d, { passive: true });
}

/* Page 2: Gift Picker */
function showGiftView(view) {
  giftCards.forEach((c) => c.classList.toggle('selected', c.dataset.giftView === view));

  if (panelLetter) panelLetter.hidden = view !== 'letter';
  if (panelCarousel) panelCarousel.hidden = view !== 'carousel';
  if (panelBouquet) panelBouquet.hidden = view !== 'bouquet';

  stopAutoRotate3d();
  if (typewriterTimer) {
    clearInterval(typewriterTimer);
    typewriterTimer = null;
  }

  if (view === 'letter') {
    burstConfetti(110);
    startTypewriter();
  } else if (view === 'carousel') {
    burstConfetti(60);
    startAutoRotate3d();
  } else if (view === 'bouquet') {
    burstConfetti(120);
  }
}

giftCards.forEach((card) => {
  card.addEventListener('click', () => showGiftView(card.dataset.giftView));
});

/* Replay */
replayBtn?.addEventListener('click', () => {
  stopAutoRotate3d();
  if (typewriterTimer) {
    clearInterval(typewriterTimer);
    typewriterTimer = null;
  }
  if (typewriterEl) typewriterEl.textContent = '';

  candles.forEach((c) => c.classList.remove('blown'));
  if (candleStatus) candleStatus.textContent = 'Tap each flame to blow out the candles (3 left)';

  giftCards.forEach((c) => c.classList.remove('selected'));
  if (panelLetter) panelLetter.hidden = true;
  if (panelCarousel) panelCarousel.hidden = true;
  if (panelBouquet) panelBouquet.hidden = true;

  enteredPin = '';
  renderPinDots();
  if (lockPeek) lockPeek.textContent = '';

  birthdayScreen?.classList.remove('active');
  birthdayScreen?.classList.add('hidden');
  setTimeout(() => {
    lockScreen?.classList.remove('hidden');
    lockScreen?.classList.add('active');
  }, 350);
});
