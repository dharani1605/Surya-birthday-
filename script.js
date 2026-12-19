const PASSCODE = '1999';
const AUDIO_SRC = './Happy-Days(chosic.com).mp3';

const LETTER_MESSAGE = `"Happy birthday to the love of my life. Thank you for walking into my world and making every single day feel like magic. I hope this new year of your life brings you as much joy, love, and happiness as you bring to mine. I love you, today and forever."`;

const lockScreen = document.getElementById('lock-screen');
const landingScreen = document.getElementById('landing-screen');
const mainApp = document.getElementById('main-app');
const openCakeBtn = document.getElementById('open-cake-btn');
const clickMeBtn = document.getElementById('click-me-btn');

const pinDots = document.querySelectorAll('.pin-dot');
const pinError = document.getElementById('pin-error');
let enteredPin = '';

const views = {
  cake: document.getElementById('view-cake'),
  hub: document.getElementById('view-hub'),
  flower: document.getElementById('view-flower'),
  message: document.getElementById('view-message'),
};

const candles = document.querySelectorAll('.candle');
const candleStatus = document.getElementById('candle-status');
const typewriterEl = document.getElementById('typewriter-text');
const bouquetPhoto = document.getElementById('bouquet-photo');
const bouquetFallback = document.getElementById('bouquet-fallback');
const bgm = document.getElementById('bgm');
const musicToggle = document.getElementById('music-toggle');

let typewriterTimer = null;
let bgmStartedByCandles = false;

function syncMusicButton() {
  if (!musicToggle || !bgm) return;
  musicToggle.classList.toggle('muted', bgm.paused);
}

function playBgm() {
  if (!bgm) return;
  if (!bgm.getAttribute('src')) bgm.src = AUDIO_SRC;
  bgm.volume = 0.25;
  bgm.play().then(syncMusicButton).catch(syncMusicButton);
}

function updatePinDots() {
  pinDots.forEach((dot, i) => {
    dot.classList.toggle('filled', i < enteredPin.length);
  });
}

function burstConfetti(count = 110) {
  if (typeof confetti !== 'function') return;
  confetti({
    particleCount: count,
    spread: 75,
    origin: { y: 0.6 },
    colors: ['#ff8a80', '#ffffff', '#ffd54f', '#f4d8d8'],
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
    if (i >= text.length) clearInterval(typewriterTimer);
  }, 24);
}

function showView(name) {
  Object.entries(views).forEach(([key, el]) => {
    el?.classList.toggle('active', key === name);
  });

  if (name === 'message') {
    startTypewriter(LETTER_MESSAGE);
  } else if (name === 'flower') {
    burstConfetti(100);
  }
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
        landingScreen?.classList.remove('hidden');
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

function enterCakeView() {
  landingScreen?.classList.add('hidden');
  mainApp?.classList.remove('hidden');
  showView('cake');
}

openCakeBtn?.addEventListener('click', enterCakeView);
clickMeBtn?.addEventListener('click', enterCakeView);

document.querySelectorAll('[data-open]').forEach((btn) => {
  btn.addEventListener('click', () => {
    showView(btn.dataset.open);
  });
});

bouquetPhoto?.addEventListener('error', () => {
  bouquetFallback?.classList.remove('hidden');
});

bouquetPhoto?.addEventListener('load', () => {
  bouquetFallback?.classList.add('hidden');
});

candles.forEach((candle) => {
  candle.addEventListener('click', () => {
    candle.classList.toggle('blown');
    const remaining = [...candles].filter((c) => !c.classList.contains('blown')).length;
    if (candleStatus) {
      candleStatus.textContent =
        remaining > 0
          ? `Tap each flame to blow out the candles (${remaining} left)`
          : 'All candles blown out! Happy 28th, Surya! 🎉';
    }
    if (remaining === 0) {
      burstConfetti(140);
      if (!bgmStartedByCandles) {
        bgmStartedByCandles = true;
        playBgm();
      }
    }
  });
});

if (bgm) {
  bgm.volume = 0.25;
  bgm.addEventListener('play', syncMusicButton);
  bgm.addEventListener('pause', syncMusicButton);
}

musicToggle?.addEventListener('click', () => {
  if (!bgm) return;
  if (bgm.paused) playBgm();
  else bgm.pause();
});

syncMusicButton();
