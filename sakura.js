// =============================================
// Sakura Petal Animation - Canvas Renderer
// =============================================

const canvas = document.getElementById('sakura-canvas');
const ctx = canvas.getContext('2d');

let petals = [];
let animFrame;

// Resize canvas
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Petal colors - pink gradient palette
const PETAL_COLORS = [
  'hsl(340, 85%, 80%)',
  'hsl(340, 80%, 88%)',
  'hsl(345, 90%, 83%)',
  'hsl(330, 70%, 85%)',
  'hsl(350, 75%, 90%)',
  'hsl(340, 60%, 92%)',
];

// Create a single sakura petal object
function createPetal() {
  return {
    x: Math.random() * canvas.width,
    y: -30 - Math.random() * 100,
    size: 6 + Math.random() * 10,
    speedX: (Math.random() - 0.5) * 1.5,
    speedY: 0.8 + Math.random() * 1.8,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.06,
    opacity: 0.4 + Math.random() * 0.6,
    sway: Math.random() * Math.PI * 2,
    swaySpeed: 0.02 + Math.random() * 0.03,
    swayAmplitude: 1.5 + Math.random() * 2.5,
    colorIndex: Math.floor(Math.random() * PETAL_COLORS.length),
  };
}

// Draw a single cherry blossom petal
function drawPetal(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.globalAlpha = p.opacity;

  const color = PETAL_COLORS[p.colorIndex];
  const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size);
  gradient.addColorStop(0, 'hsl(0, 0%, 100%)');
  gradient.addColorStop(0.4, color);
  gradient.addColorStop(1, 'hsl(340, 60%, 70%)');

  ctx.fillStyle = gradient;

  // Draw 5-petal flower shape
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const angle = (i * Math.PI * 2) / 5 - Math.PI / 2;
    const cx = Math.cos(angle) * p.size * 0.5;
    const cy = Math.sin(angle) * p.size * 0.5;
    const nextAngle = ((i + 1) * Math.PI * 2) / 5 - Math.PI / 2;

    if (i === 0) ctx.moveTo(cx + Math.cos(angle) * p.size * 0.4, cy + Math.sin(angle) * p.size * 0.4);

    // Bezier curve for petal shape
    const tipX = Math.cos(angle) * p.size;
    const tipY = Math.sin(angle) * p.size;
    const nextCx = Math.cos(nextAngle) * p.size * 0.5;
    const nextCy = Math.sin(nextAngle) * p.size * 0.5;

    ctx.bezierCurveTo(
      cx + tipX * 0.3 + Math.cos(angle + 0.5) * p.size * 0.4,
      cy + tipY * 0.3 + Math.sin(angle + 0.5) * p.size * 0.4,
      nextCx + tipX * 0.3 + Math.cos(nextAngle - 0.5) * p.size * 0.4,
      nextCy + tipY * 0.3 + Math.sin(nextAngle - 0.5) * p.size * 0.4,
      nextCx + Math.cos(nextAngle) * p.size * 0.4,
      nextCy + Math.sin(nextAngle) * p.size * 0.4
    );
  }
  ctx.closePath();
  ctx.fill();

  // Center detail
  ctx.fillStyle = 'hsl(45, 90%, 70%)';
  ctx.globalAlpha = p.opacity * 0.8;
  ctx.beginPath();
  ctx.arc(0, 0, p.size * 0.18, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// Initialize petals pool
function initPetals() {
  petals = [];
  const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 18000));
  for (let i = 0; i < count; i++) {
    const p = createPetal();
    // Scatter initially across entire screen
    p.y = Math.random() * canvas.height;
    petals.push(p);
  }
}

// Main animation loop
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Occasionally spawn new petals
  if (petals.length < 80 && Math.random() < 0.3) {
    petals.push(createPetal());
  }

  petals.forEach((p, i) => {
    // Update position
    p.sway += p.swaySpeed;
    p.x += p.speedX + Math.sin(p.sway) * p.swayAmplitude * 0.1;
    p.y += p.speedY;
    p.rotation += p.rotationSpeed;

    // Draw petal
    drawPetal(p);

    // Remove if off screen
    if (p.y > canvas.height + 50 || p.x < -100 || p.x > canvas.width + 100) {
      petals.splice(i, 1);
    }
  });

  animFrame = requestAnimationFrame(animate);
}

initPetals();
animate();

// Pause animation when tab is hidden to save resources
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    cancelAnimationFrame(animFrame);
  } else {
    animate();
  }
});
