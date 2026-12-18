const PASSCODE = '1999';
const AUDIO_SRC = './Happy-Days(chosic.com).mp3';

const LETTER_MESSAGE = `Happy Birthday, Surya! ❤️

I hope this year brings you everything your heart has been wishing for. Keep smiling, keep growing, and never lose the beautiful person you are. May life always give you reasons to be happy. Stay blessed, stay special! ❤️`;

const lockScreen = document.getElementById('lock-screen');
const mailScreen = document.getElementById('mail-screen');
const mainApp = document.getElementById('main-app');
const openMailBtn = document.getElementById('open-mail-btn');

const pinDots = document.querySelectorAll('.pin-dot');
const pinError = document.getElementById('pin-error');
let enteredPin = '';

const pages = document.querySelectorAll('.page');
const candles = document.querySelectorAll('.candle');
const candleStatus = document.getElementById('candle-status');
const giftCards = document.querySelectorAll('.gift-card');

const panelLetter = document.getElementById('gift-panel-letter');
const panelCarousel = document.getElementById('gift-panel-carousel');
const panelBouquet = document.getElementById('gift-panel-bouquet');
const typewriterEl = document.getElementById('typewriter-text');
const mailGiftsLine = document.getElementById('mail-gifts-line');

const carouselEl = document.getElementById('carousel-3d');
const carouselCards = document.querySelectorAll('.card-3d');
const prevBtn = document.getElementById('prev-3d');
const nextBtn = document.getElementById('next-3d');
let carouselIndex = 0;

let typewriterTimer = null;
const bgm = document.getElementById('bgm');
const musicToggle = document.getElementById('music-toggle');

function syncMusicButton() {
  if (!musicToggle || !bgm) return;
  musicToggle.classList.toggle('muted', bgm.paused);
}

function playBgm() {
  if (!bgm) return;
  if (!bgm.getAttribute('src')) {
    bgm.src = AUDIO_SRC;
  }
  bgm.volume = 0.25;
  bgm.play().then(syncMusicButton).catch(syncMusicButton);
}

function updatePinDots() {
  pinDots.forEach((dot, i) => {
    dot.classList.toggle('filled', i < enteredPin.length);
  });
}

document.querySelectorAll('.key-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.key;
    const action = btn.dataset.action;

    if (action === 'clear') {
      enteredPin = '';
      pinError.textContent = '';
      updatePinDots();
      return;
    }

    if (action === 'back') {
      enteredPin = enteredPin.slice(0, -1);
      pinError.textContent = '';
      updatePinDots();
      return;
    }

    if (!key || enteredPin.length >= 4) return;
    enteredPin += key;
    pinError.textContent = '';
    updatePinDots();

    if (enteredPin.length === 4) {
      if (enteredPin === PASSCODE) {
        lockScreen?.classList.add('hidden');
        mailScreen?.classList.remove('hidden');
      } else {
        pinError.textContent = 'Incorrect passcode. Try again.';
        setTimeout(() => {
          enteredPin = '';
          updatePinDots();
        }, 450);
      }
    }
  });
});

openMailBtn?.addEventListener('click', () => {
  mailScreen?.classList.add('hidden');
  mainApp?.classList.remove('hidden');
  playBgm();
  showPage(0);
});

function showPage(index) {
  pages.forEach((page, i) => {
    page.classList.toggle('active', i === index);
  });

  if (index === 1) {
    mailGiftsLine?.classList.remove('hidden');
    showGiftView('letter');
  }
}

function burstConfetti(count = 100) {
  if (typeof confetti !== 'function') return;
  confetti({
    particleCount: count,
    spread: 75,
    origin: { y: 0.6 },
    colors: ['#ff8a80', '#ffffff', '#ffd54f', '#80d8ff'],
  });
}

function startTypewriter(text) {
  if (!typewriterEl) return;
  clearInterval(typewriterTimer);
  typewriterEl.textContent = '';
  let i = 0;

  typewriterTimer = setInterval(() => {
    typewriterEl.textContent += text.charAt(i);
    i += 1;
    if (i >= text.length) {
      clearInterval(typewriterTimer);
    }
  }, 24);
}

function layoutCarousel() {
  const total = carouselCards.length;
  if (!total || !carouselEl) return;
  const angle = 360 / total;
  const radius = 190;

  carouselCards.forEach((card, i) => {
    card.style.transform = `rotateY(${i * angle}deg) translateZ(${radius}px)`;
  });
  carouselEl.style.transform = `translateZ(-${radius}px) rotateY(${-carouselIndex * angle}deg)`;
}

prevBtn?.addEventListener('click', () => {
  const total = carouselCards.length || 1;
  carouselIndex = (carouselIndex - 1 + total) % total;
  layoutCarousel();
});

nextBtn?.addEventListener('click', () => {
  const total = carouselCards.length || 1;
  carouselIndex = (carouselIndex + 1) % total;
  layoutCarousel();
});

function showGiftView(view) {
  giftCards.forEach((card) => {
    card.classList.toggle('active', card.dataset.giftView === view);
  });

  panelLetter?.classList.toggle('hidden', view !== 'letter');
  panelCarousel?.classList.toggle('hidden', view !== 'carousel');
  panelBouquet?.classList.toggle('hidden', view !== 'bouquet');

  if (view === 'letter') {
    startTypewriter(LETTER_MESSAGE);
  } else if (view === 'carousel') {
    layoutCarousel();
  } else if (view === 'bouquet') {
    burstConfetti(120);
  }
}

candles.forEach((candle) => {
  candle.addEventListener('click', () => {
    candle.classList.toggle('blown');
    const remaining = [...candles].filter((c) => !c.classList.contains('blown')).length;
    if (candleStatus) {
      candleStatus.textContent =
        remaining > 0
          ? `Tap each flame to blow out the candles (${remaining} left)`
          : 'All candles blown out! Tap "Pick your gift →"';
    }
    if (remaining === 0) burstConfetti(140);
  });
});

giftCards.forEach((card) => {
  card.addEventListener('click', () => {
    showGiftView(card.dataset.giftView);
  });
});

document.querySelectorAll('[data-next]').forEach((btn) => {
  btn.addEventListener('click', () => {
    showPage(Number(btn.dataset.next));
  });
});

if (bgm) {
  bgm.volume = 0.25;
  bgm.addEventListener('play', syncMusicButton);
  bgm.addEventListener('pause', syncMusicButton);
}

musicToggle?.addEventListener('click', () => {
  if (!bgm) return;
  if (bgm.paused) {
    playBgm();
  } else {
    bgm.pause();
  }
});

syncMusicButton();
