// ============================
//  PARTÍCULAS FLOTANTES
// ============================

const container = document.getElementById('particles');
const symbols = ['❤️', '💕', '🐾', '✨', '💖', '🌹', '💗'];

function createParticle() {
  const el = document.createElement('div');
  el.className = 'particle';
  el.textContent = symbols[Math.floor(Math.random() * symbols.length)];

  const size = 10 + Math.random() * 14;
  const left = Math.random() * 100;
  const duration = 8 + Math.random() * 14;
  const delay = Math.random() * 12;

  el.style.cssText = `
    left: ${left}%;
    font-size: ${size}px;
    animation-duration: ${duration}s;
    animation-delay: ${delay}s;
  `;

  container.appendChild(el);
}

// Crear 22 partículas
for (let i = 0; i < 22; i++) {
  createParticle();
}