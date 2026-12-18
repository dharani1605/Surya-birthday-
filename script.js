const openBtn = document.getElementById('open-btn');
const openingScreen = document.getElementById('opening-screen');
const birthdayScreen = document.getElementById('birthday-screen');

function openMail() {
  confetti({
    particleCount: 100,
    spread: 75,
    origin: { y: 0.6 },
    colors: ['#ff8a80', '#ffffff', '#ffd54f', '#80d8ff']
  });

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
