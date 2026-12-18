const openBtn = document.getElementById('open-btn');
const openingScreen = document.getElementById('opening-screen');
const birthdayScreen = document.getElementById('birthday-screen');

const pages = document.querySelectorAll('.page');
const dots = document.querySelectorAll('.dot');

const track = document.getElementById('carousel-track');
const slides = document.querySelectorAll('.slide');
const prevSlideBtn = document.getElementById('prev-slide');
const nextSlideBtn = document.getElementById('next-slide');

const candles = document.querySelectorAll('.candle');
const candleStatus = document.getElementById('candle-status');

const giftCards = document.querySelectorAll('.gift-card');
const giftReveal = document.getElementById('gift-reveal');
const replayBtn = document.getElementById('replay-btn');

let slideIndex = 0;

function burstConfetti(count = 100) {
  confetti({
    particleCount: count,
    spread: 75,
    origin: { y: 0.6 },
    colors: ['#ff8a80', '#ffffff', '#ffd54f', '#80d8ff']
  });
}

function goToPage(index) {
  pages.forEach((p, i) => p.classList.toggle('active', i === index));
  dots.forEach((d, i) => d.classList.toggle('active', i === index));
}

function openMail() {
  burstConfetti(100);
  goToPage(0);

  openingScreen.classList.remove('active');
  openingScreen.classList.add('hidden');

  setTimeout(() => {
    birthdayScreen.classList.remove('hidden');
    birthdayScreen.classList.add('active');
    document.body.style.overflow = 'auto';
  }, 450);
}

openBtn.addEventListener('click', openMail);
openBtn.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') openMail();
});

document.querySelectorAll('[data-next]').forEach((btn) => {
  btn.addEventListener('click', () => goToPage(Number(btn.dataset.next)));
});

dots.forEach((dot) => {
  dot.addEventListener('click', () => goToPage(Number(dot.dataset.go)));
});

function updateCarousel() {
  track.style.transform = `translateX(-${slideIndex * 100}%)`;
}

prevSlideBtn.addEventListener('click', () => {
  slideIndex = (slideIndex - 1 + slides.length) % slides.length;
  updateCarousel();
});

nextSlideBtn.addEventListener('click', () => {
  slideIndex = (slideIndex + 1) % slides.length;
  updateCarousel();
});

candles.forEach((candle) => {
  candle.addEventListener('click', () => {
    candle.classList.toggle('blown');
    const remaining = document.querySelectorAll('.candle:not(.blown)').length;
    if (remaining === 0) {
      candleStatus.textContent = 'Wish made! 🎉 All candles blown out!';
      burstConfetti(140);
    } else {
      candleStatus.textContent = `Tap each flame to blow out the candles (${remaining} left)`;
    }
  });
});

giftCards.forEach((card) => {
  card.addEventListener('click', () => {
    giftCards.forEach((c) => c.classList.remove('selected'));
    card.classList.add('selected');
    giftReveal.textContent = card.dataset.gift;
    burstConfetti(60);
  });
});

replayBtn.addEventListener('click', () => {
  candles.forEach((c) => c.classList.remove('blown'));
  candleStatus.textContent = 'Tap each flame to blow out the candles (3 left)';
  giftCards.forEach((c) => c.classList.remove('selected'));
  giftReveal.textContent = 'Tap a gift above to see what you unlocked.';
  slideIndex = 0;
  updateCarousel();

  birthdayScreen.classList.remove('active');
  birthdayScreen.classList.add('hidden');
  setTimeout(() => {
    openingScreen.classList.remove('hidden');
    openingScreen.classList.add('active');
  }, 350);
});
