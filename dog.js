// ============================
//  PERRITO ANIMADO v5
//  Posiciones unificadas — sin flotación
// ============================

const canvas = document.getElementById('dogCanvas');
const ctx = canvas.getContext('2d');
const W = canvas.width;
const H = canvas.height;

const phrases = [
  "Te amo tanto que ya no me veo sin ti porque lo eres todo para mi",
  "Amo el gran esfuerzo que haces todos los dias y estoy muy orgulloso de ti",
  "Tu sonrisa es lo más hermoso que he visto en mi vida, asi que te hare sonrerir mucho",
  "Gracias por haberme dado una oportunidad de ser tu novio, te amo mucho",
  "Eres la mejor novia del mundo y no tienes porque pensar lo contrario"
];

let petCount = 0;
let phraseIndex = 0;
let tailAngle = 0;
let tailDir = 1;
let tailSpeed = 0.05;
let blinkTimer = 0;
let eyeOpen = true;
let petAnimation = 0;
let petAnimDir = 0;
let isHappy = false;
let happyTimer = 0;
let earWiggle = 0;
let earWiggleDir = 1;

document.getElementById('loveMessage').textContent = "Acaricia al perrito 🐾";

// ======================================================
//  SISTEMA DE COORDENADAS:
//  Centro del canvas = (0,0)
//  El perro completo ocupa aprox Y: -105 (top cabeza) a +120 (patas)
//  Cuerpo centro: Y = +55
//  Cabeza centro: Y = -30
//  Se tocan en Y ≈ +10 (top cuerpo) / Y ≈ +10 (base cabeza)
// ======================================================

function drawScene() {
  ctx.clearRect(0, 0, W, H);

  // Fondo vino oscuro
  const bgGrad = ctx.createRadialGradient(W/2, H/2, 15, W/2, H/2, W/2);
  bgGrad.addColorStop(0,   '#200308');
  bgGrad.addColorStop(0.65,'#130104');
  bgGrad.addColorStop(1,   '#070001');
  ctx.beginPath();
  ctx.arc(W/2, H/2, W/2, 0, Math.PI*2);
  ctx.fillStyle = bgGrad;
  ctx.fill();

  ctx.save();
  ctx.translate(W/2, H/2);
  ctx.translate(0, petAnimation * -9);

  // Orden de capas: cola primero, luego cuerpo, luego cabeza encima
  drawTail();
  drawBody();    // centro en (0, +55), top en (0, +11)
  drawHead();    // dibuja cabeza cuyo fondo llega hasta Y≈+12 → se solapa con cuerpo
  drawEars(earWiggle);
  drawFace();

  ctx.restore();
}

// ======== CUERPO — centro Y=+55 ========
function drawBody() {
  ctx.save();
  ctx.translate(0, 60);

  ctx.shadowColor = 'rgba(0,0,0,0.4)';
  ctx.shadowBlur = 14;

  // Torso blanco, radio vertical 46 → top en 60-46 = +14
  ctx.beginPath();
  ctx.ellipse(0, 0, 42, 46, 0, 0, Math.PI*2);
  ctx.fillStyle = '#f3eee5';
  ctx.fill();

  ctx.shadowBlur = 0;

  // Vientre
  ctx.beginPath();
  ctx.ellipse(4, 12, 25, 30, 0.06, 0, Math.PI*2);
  ctx.fillStyle = '#eae4d9';
  ctx.fill();

  // Contorno
  ctx.beginPath();
  ctx.ellipse(0, 0, 42, 46, 0, 0, Math.PI*2);
  ctx.strokeStyle = 'rgba(190,178,160,0.25)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  drawLeg(-17, 38);
  drawLeg( 17, 40);

  ctx.restore();
}

function drawLeg(x, y) {
  ctx.save();
  ctx.translate(x, y);

  ctx.beginPath();
  ctx.roundRect(-6, -4, 13, 24, [4,4,8,8]);
  ctx.fillStyle = '#eee8de';
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(0, 22, 8.5, 5.5, 0, 0, Math.PI*2);
  ctx.fillStyle = '#e5ddd0';
  ctx.fill();

  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.arc(i * 3.2, 25.5, 1.8, 0, Math.PI*2);
    ctx.fillStyle = '#d8d0c2';
    ctx.fill();
  }
  ctx.restore();
}

// ======== COLA ========
function drawTail() {
  ctx.save();
  ctx.translate(42, 65);
  ctx.rotate(Math.sin(tailAngle) * 0.52);

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(24, -5, 36, -24, 20, -44);
  ctx.strokeStyle = '#e8e2d6';
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(24, -5, 36, -24, 20, -44);
  ctx.strokeStyle = '#f3eee5';
  ctx.lineWidth = 7;
  ctx.stroke();

  ctx.restore();
}

// ======== CABEZA — base en Y≈+14, centro en Y≈-30 ========
// La cabeza se dibuja en el origen (0,0) del canvas centrado.
// Su base (parte baja) llega hasta Y=+14, que es justo donde empieza el cuerpo.
function drawHead() {
  ctx.save();

  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 18;

  // Path de cabeza: base en Y=+14, top en Y≈-96
  // Mejillas anchas, frente natural
  ctx.beginPath();
  ctx.moveTo(-30, 22);  // base izquierda — coincide con top del cuerpo
  ctx.bezierCurveTo(-65, 8, -68, -47, -38, -70);
  ctx.bezierCurveTo(-18, -86, 18, -86, 38, -70);
  ctx.bezierCurveTo(68, -47, 65, 8, 30, 22); // base derecha
  ctx.closePath();
  ctx.fillStyle = '#1a1a1a';
  ctx.fill();

  ctx.shadowBlur = 0;

  // Hocico blanco — centrado en Y=−15
  ctx.beginPath();
  ctx.ellipse(0, -7, 26, 28, 0, 0, Math.PI*2);
  ctx.fillStyle = '#f0ebe0';
  ctx.fill();

  // Fusión gradiente hocico → negro
  const mGrad = ctx.createRadialGradient(0, -16, 6, 0, -16, 36);
  mGrad.addColorStop(0,    'rgba(240,235,224,0)');
  mGrad.addColorStop(0.5,  'rgba(240,235,224,0)');
  mGrad.addColorStop(1,    'rgba(26,26,26,0.95)');
  ctx.beginPath();
  ctx.ellipse(0, -7, 27, 29, 0, 0, Math.PI*2);
  ctx.fillStyle = mGrad;
  ctx.fill();

  // Raya blanca frente
  ctx.beginPath();
  ctx.ellipse(0, -60, 7, 16, 0, 0, Math.PI*2);
  ctx.fillStyle = '#e4dece';
  ctx.fill();
  const rGrad = ctx.createRadialGradient(0, -60, 2, 0, -60, 11);
  rGrad.addColorStop(0.55, 'rgba(228,222,206,0)');
  rGrad.addColorStop(1,    'rgba(26,26,26,0.97)');
  ctx.beginPath();
  ctx.ellipse(0, -60, 8, 17, 0, 0, Math.PI*2);
  ctx.fillStyle = rGrad;
  ctx.fill();

  // Manchas café sobre ojos
  paintBrow(-24, -48, -0.22);
  paintBrow( 24, -48,  0.22);

  ctx.restore();
}

function paintBrow(cx, cy, angle) {
  ctx.beginPath();
  ctx.ellipse(cx, cy, 13, 8, angle, 0, Math.PI*2);
  ctx.fillStyle = '#9c5c26';
  ctx.fill();

  const g = ctx.createRadialGradient(cx, cy, 3, cx, cy, 16);
  g.addColorStop(0.48, 'rgba(156,92,38,0)');
  g.addColorStop(1,    'rgba(26,26,26,0.95)');
  ctx.beginPath();
  ctx.ellipse(cx, cy, 14, 9, angle, 0, Math.PI*2);
  ctx.fillStyle = g;
  ctx.fill();
}

// ======== OREJAS TRIANGULARES CORTAS ========
function drawEars(w) {
  // Oreja izquierda
  ctx.save();
  ctx.translate(-40, -72);
  ctx.rotate(-0.14 + w * 0.13);

  ctx.beginPath();
  ctx.moveTo(-13, 18);
  ctx.quadraticCurveTo(-20, -2,  -7, -20);
  ctx.quadraticCurveTo(  0, -28,  7, -20);
  ctx.quadraticCurveTo( 20, -2,  13,  18);
  ctx.closePath();
  ctx.fillStyle = '#1a1a1a';
  ctx.fill();

  // Interior
  ctx.beginPath();
  ctx.moveTo(-6, 12);
  ctx.quadraticCurveTo(-10, 0, -3, -12);
  ctx.quadraticCurveTo(  0,-18,  3, -12);
  ctx.quadraticCurveTo( 10, 0,   6,  12);
  ctx.closePath();
  ctx.fillStyle = '#4a1520';
  ctx.fill();

  ctx.restore();

  // Oreja derecha
  ctx.save();
  ctx.translate(40, -72);
  ctx.rotate(0.14 - w * 0.13);

  ctx.beginPath();
  ctx.moveTo(13, 18);
  ctx.quadraticCurveTo(20, -2,   7, -20);
  ctx.quadraticCurveTo( 0, -28, -7, -20);
  ctx.quadraticCurveTo(-20, -2, -13,  18);
  ctx.closePath();
  ctx.fillStyle = '#1a1a1a';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(6, 12);
  ctx.quadraticCurveTo(10, 0,  3, -12);
  ctx.quadraticCurveTo( 0,-18,-3, -12);
  ctx.quadraticCurveTo(-10, 0,-6,  12);
  ctx.closePath();
  ctx.fillStyle = '#4a1520';
  ctx.fill();

  ctx.restore();
}

// ======== CARA ========
function drawFace() {
  ctx.save();

  drawEye(-23, -38);
  drawEye( 23, -38);

  // Nariz
  ctx.shadowColor = 'rgba(0,0,0,0.35)';
  ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.ellipse(0, -10, 12, 8.5, 0, 0, Math.PI*2);
  ctx.fillStyle = '#0e0e0e';
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.beginPath();
  ctx.ellipse(-3.5, -14, 4, 2.2, -0.3, 0, Math.PI*2);
  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0,-10); ctx.lineTo(0,-2);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Boca
  ctx.beginPath();
  ctx.moveTo(-10, 1);
  ctx.quadraticCurveTo(0, isHappy ? 15 : 9, 10, 1);
  ctx.strokeStyle = '#6a3830';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Lengüita
  if (isHappy) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 10, 7, 0, Math.PI);
    ctx.fillStyle = '#e84060';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0,10); ctx.lineTo(0,17);
    ctx.strokeStyle = '#c02848';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  // Bigotes
  ctx.strokeStyle = 'rgba(210,195,172,0.42)';
  ctx.lineWidth = 0.9;
  ctx.lineCap = 'round';
  [[-36,-4,-13,-2],[-40,0,-13,0],[-36,4,-13,2]].forEach(([x1,y1,x2,y2])=>{
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
  });
  [[36,-4,13,-2],[40,0,13,0],[36,4,13,2]].forEach(([x1,y1,x2,y2])=>{
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
  });

  ctx.restore();
}

function drawEye(x, y) {
  ctx.save();
  ctx.translate(x, y);

  ctx.beginPath();
  ctx.ellipse(0, 0, 12, 11, 0, 0, Math.PI*2);
  ctx.fillStyle = '#c8a47c';
  ctx.fill();

  if (eyeOpen) {
    const ir = ctx.createRadialGradient(0,1,1,0,1,8);
    ir.addColorStop(0,   '#b86020');
    ir.addColorStop(0.5, '#7a3c0e');
    ir.addColorStop(1,   '#3c1a06');
    ctx.beginPath();
    ctx.arc(0, 1, 8, 0, Math.PI*2);
    ctx.fillStyle = ir;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 1, 4.8, 0, Math.PI*2);
    ctx.fillStyle = '#080504';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(-2.8, -1.8, 2.8, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(2.8, 3.2, 1.3, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.quadraticCurveTo(0, 7, 8, 0);
    ctx.strokeStyle = '#4e2810';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.ellipse(0, 0, 12, 11, 0, 0, Math.PI*2);
  ctx.strokeStyle = 'rgba(50,22,8,0.28)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.restore();
}

// ======== LOOP ========
function animate() {
  const spd = isHappy ? 0.15 : tailSpeed;
  tailAngle += spd * tailDir;
  if (Math.abs(tailAngle) > 1.35) tailDir *= -1;

  blinkTimer++;
  const bi = isHappy ? 85 : 160;
  if (blinkTimer > bi) {
    eyeOpen = false;
    if (blinkTimer > bi + 9) { eyeOpen = true; blinkTimer = 0; }
  }

  earWiggle += 0.028 * earWiggleDir;
  if (Math.abs(earWiggle) > 1) earWiggleDir *= -1;

  if (petAnimDir === 1) {
    petAnimation = Math.min(petAnimation + 0.13, 1);
    if (petAnimation >= 1) petAnimDir = -1;
  } else if (petAnimDir === -1) {
    petAnimation = Math.max(petAnimation - 0.09, 0);
    if (petAnimation <= 0) petAnimDir = 0;
  }

  if (happyTimer > 0) { happyTimer--; isHappy = true; }
  else isHappy = false;

  drawScene();
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);

// ======== INTERACCIÓN ========
function pet(event) {
  petCount++;
  petAnimDir = 1;
  happyTimer = 95;

  const newPhrase = phrases[phraseIndex % phrases.length];
  phraseIndex++;

  const msgEl   = document.getElementById('loveMessage');
  const countEl = document.getElementById('petCount');
  const box     = document.getElementById('messageBox');

  msgEl.classList.add('fade-out');
  setTimeout(() => {
    msgEl.textContent = newPhrase;
    msgEl.classList.remove('fade-out');
    msgEl.classList.add('fade-in');
    setTimeout(() => msgEl.classList.remove('fade-in'), 500);
  }, 200);

  countEl.textContent = `Caricias: ${petCount} 🐾`;
  box.classList.add('glow');
  setTimeout(() => box.classList.remove('glow'), 900);
  spawnFlyingHeart(event);
}

function spawnFlyingHeart(event) {
  const heart = document.createElement('div');
  heart.className = 'flying-heart';
  const symbols = ['❤️','💕','💖','🐾','✨','🌹','💗'];
  heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  let x, y;
  if (event.touches) { x = event.touches[0].clientX; y = event.touches[0].clientY; }
  else { x = event.clientX; y = event.clientY; }
  heart.style.left = (x - 10 + (Math.random()*24-12)) + 'px';
  heart.style.top  = (y - 10) + 'px';
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1200);
}

canvas.addEventListener('click', pet);
canvas.addEventListener('touchstart', (e) => { e.preventDefault(); pet(e); }, { passive: false });