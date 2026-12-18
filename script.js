* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background-color: #9bb8f5;
  font-family: 'Quicksand', sans-serif;
  min-height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.screen {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.screen.hidden {
  opacity: 0;
  pointer-events: none;
  transform: scale(0.96);
}

.screen.active {
  opacity: 1;
  pointer-events: auto;
  transform: scale(1);
}

.mail-wrapper {
  text-align: center;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.mail-title {
  font-family: 'Caveat', cursive;
  font-size: 2.8rem;
  font-weight: 700;
  margin-bottom: 24px;
  color: #ffffff;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  transform: rotate(-3deg);
}

.envelope-area {
  position: relative;
  display: inline-block;
  padding: 20px 44px;
  transition: transform 0.25s ease;
}

.mail-wrapper:hover .envelope-area {
  transform: scale(1.05);
}

.envelope {
  position: relative;
  width: 210px;
  height: 135px;
  background-color: #faf0f1;
  border-radius: 6px;
  box-shadow: 0 12px 28px rgba(45, 70, 128, 0.2);
  overflow: hidden;
  border: 2px solid #ecd9db;
}

.flap {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #fdf6f6;
  clip-path: polygon(0 0, 100% 0, 50% 56%);
  border-bottom: 1.5px solid #e0c8ca;
  filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.08));
  z-index: 2;
}

.seal {
  position: absolute;
  top: 56%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 34px;
  height: 34px;
  background: radial-gradient(circle at 35% 35%, #e66b56, #b83a28);
  border-radius: 50%;
  box-shadow: 0 3px 8px rgba(120, 30, 15, 0.35), inset 0 1px 3px rgba(255, 255, 255, 0.3);
  z-index: 3;
}

.seal::after {
  content: "";
  position: absolute;
  inset: 5px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 220, 210, 0.4);
}

.heart {
  position: absolute;
  color: #ffffff;
  font-size: 1.3rem;
  animation: float 3s ease-in-out infinite;
}

.h1 { top: 28px; left: 10px; font-size: 1.2rem; transform: rotate(-18deg); animation-delay: 0s; }
.h2 { top: 65px; left: 2px; font-size: 0.9rem; transform: rotate(10deg); animation-delay: 0.6s; }
.h3 { bottom: 20px; left: 6px; font-size: 1.7rem; transform: rotate(-12deg); animation-delay: 1.2s; }
.h4 { top: 18px; right: 12px; font-size: 1.1rem; transform: rotate(16deg); animation-delay: 0.4s; }
.h5 { top: 48px; right: 0px; font-size: 0.85rem; transform: rotate(-10deg); animation-delay: 1s; }
.h6 { bottom: 26px; right: 4px; font-size: 1.8rem; transform: rotate(14deg); animation-delay: 0.8s; }

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(var(--r, -10deg)); }
  50% { transform: translateY(-6px) rotate(var(--r, -10deg)); }
}

.tap-text {
  margin-top: 18px;
  font-family: 'Caveat', cursive;
  font-size: 1.45rem;
  color: #ffffff;
  opacity: 0.9;
  letter-spacing: 0.5px;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.65; }
  50% { opacity: 1; }
}

.card {
  background: #ffffff;
  color: #3a4a6b;
  max-width: 420px;
  width: 100%;
  padding: 36px 28px;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 18px 40px rgba(45, 70, 128, 0.18);
}

.card h2 {
  font-family: 'Caveat', cursive;
  font-size: 2.5rem;
  color: #e05a47;
  margin-bottom: 14px;
}

.card p {
  line-height: 1.65;
  font-size: 1.05rem;
  margin-bottom: 16px;
}

.signature {
  font-family: 'Caveat', cursive;
  font-size: 1.5rem;
  color: #6b88c9;
  margin-top: 10px;
}
  
