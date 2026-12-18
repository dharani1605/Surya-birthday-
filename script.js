const LETTER_MESSAGE = `Happy Birthday, Surya! ❤️

I hope this year brings you everything your heart has been wishing for. Keep smiling, keep growing, and never lose the beautiful person you are. May life always give you reasons to be happy. Stay blessed, stay special! ❤️`;

const pages = document.querySelectorAll('.page');
const candles = document.querySelectorAll('.candle');
const candleStatus = document.getElementById('candle-status');
const giftCards = document.querySelectorAll('.gift-card');

const panelLetter = document.getElementById('gift-panel-letter');
const panelCarousel = document.getElementById('gift-panel-carousel');
const panelBouquet = document.getElementById('gift-panel-bouquet');
const typewriterEl = document.getElementById('typewriter-text');
const mailGiftsLine = document.getElementById('mail-gifts-line');

const bouquetPhotoFrame = document.getElementById('bouquet-photo-frame');
const bouquetPhoto = document.getElementById('bouquet-photo');
let bouquetPhotoTimer = null;
let typewriterTimer = null;

const bgm = document.getElementById('bgm');
const musicToggle = document.getElementById('music-toggle');

function showPage(index) {
  pages.forEach((page, i) => {
    page.classList.toggle('active', i === index);
  });

  if (index === 1) {
    if (mailGiftsLine) mailGiftsLine.classList.remove('hidden');
    showGiftView('letter');
  } else {
    clearTimeout(bouquetPhotoTimer);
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

function showGiftView(view) {
  giftCards.forEach((card) => {
    card.classList.toggle('active', card.dataset.giftView === view);
  });

  panelLetter?.classList.toggle('hidden', view !== 'letter');
  panelCarousel?.classList.toggle('hidden', view !== 'carousel');
  panelBouquet?.classList.toggle('hidden', view !== 'bouquet');

  if (view === 'letter') {
    clearTimeout(bouquetPhotoTimer);
    startTypewriter(LETTER_MESSAGE);
  } else if (view === 'bouquet') {
    if (bouquetPhoto && !bouquetPhoto.complete) {
      bouquetPhoto.src = './Screenshot_2026_1218_232221.jpg';
    }
    burstConfetti(120);
    scheduleBouquetPhotoHide();
  } else {
    clearTimeout(bouquetPhotoTimer);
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

if (bgm) bgm.volume = 0.25;
musicToggle?.addEventListener('click', () => {
  if (!bgm || !bgm.src) return;
  if (bgm.paused) {
    bgm.play().catch(() => {});
  } else {
    bgm.pause();
  }
});

showPage(0);
