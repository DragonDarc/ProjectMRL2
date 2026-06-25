// =============================================
// Main Portfolio JavaScript
// =============================================

// ─── Navbar Scroll Behavior ───────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNavLink();
});

// ─── Active nav link on scroll ────────────────
function updateActiveNavLink() {
  const sections = ['home', 'about', 'skills', 'projects', 'contact'];
  const scrollPos = window.scrollY + 120;

  sections.forEach(id => {
    const section = document.getElementById(id);
    const link = document.querySelector(`a[href="#${id}"]`);
    if (section && link) {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (scrollPos >= top && scrollPos < bottom) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

// ─── Mobile Menu ──────────────────────────────
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});

document.addEventListener('click', (e) => {
  if (!menuToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
    mobileMenu.classList.remove('open');
  }
});

// ─── Typewriter Effect ────────────────────────
const roles = [
  'Full-Stack Developer',
  'UI/UX Designer',
  'Creative Coder',
  'Web Artist',
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const roleEl = document.getElementById('typed-role');

function typeWriter() {
  const current = roles[roleIndex];

  if (isDeleting) {
    roleEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    roleEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 50 : 90;

  if (!isDeleting && charIndex === current.length) {
    delay = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }

  setTimeout(typeWriter, delay);
}

setTimeout(typeWriter, 1000);

// ─── Scroll Reveal Animations ─────────────────
function setupReveal() {
  const revealTargets = document.querySelectorAll(
    '.section-header, .about-content, .skills-tabs, .skills-view.active, .project-card, .contact-content, .stat-box, .hex-item, .skill-bar-item, .float-card'
  );

  revealTargets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 80 * i);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  revealTargets.forEach(el => observer.observe(el));
}

setupReveal();

// ─── Skills Tabs ──────────────────────────────
const skillsTabs = document.querySelectorAll('.skills-tab');
const skillsViews = document.querySelectorAll('.skills-view');

skillsTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const targetTab = tab.dataset.tab;

    skillsTabs.forEach(t => t.classList.remove('active'));
    skillsViews.forEach(v => v.classList.remove('active'));

    tab.classList.add('active');
    const targetView = document.getElementById(`view-${targetTab}`);
    if (targetView) {
      targetView.classList.add('active');

      if (targetTab === 'bars') {
        setTimeout(animateBars, 100);
      }
      if (targetTab === 'radar') {
        setTimeout(drawRadarChart, 100);
      }
    }
  });
});

// ─── Skill Bars Animation ─────────────────────
function animateBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  bars.forEach((bar, i) => {
    setTimeout(() => {
      bar.classList.add('animated');
    }, i * 100);
  });
}

// Animate on first visit to bars tab
const barsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    const activeTab = document.querySelector('.skills-tab.active');
    if (activeTab && activeTab.dataset.tab === 'bars') {
      animateBars();
    }
    barsObserver.disconnect();
  }
}, { threshold: 0.3 });

const barsView = document.getElementById('view-bars');
if (barsView) barsObserver.observe(barsView);

// ─── Radar Chart ──────────────────────────────
const radarData = [
  { label: 'Frontend',    value: 92, color: 'hsl(340, 85%, 70%)' },
  { label: 'Backend',     value: 78, color: 'hsl(270, 70%, 70%)' },
  { label: 'UI/UX',       value: 88, color: 'hsl(45, 90%, 65%)' },
  { label: 'Database',    value: 72, color: 'hsl(200, 80%, 65%)' },
  { label: 'DevOps',      value: 60, color: 'hsl(120, 60%, 60%)' },
  { label: 'Mobile',      value: 55, color: 'hsl(30, 80%, 65%)' },
];

function drawRadarChart() {
  const canvas = document.getElementById('radar-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const cx = W / 2;
  const cy = H / 2;
  const maxR = Math.min(W, H) * 0.38;
  const sides = radarData.length;
  const levels = 5;

  ctx.clearRect(0, 0, W, H);

  // Background grid rings
  for (let l = levels; l >= 1; l--) {
    const r = (maxR * l) / levels;
    const fillAlpha = l === levels ? 0.04 : 0;
    ctx.fillStyle = `hsl(225, 30%, 30%, ${fillAlpha})`;
    ctx.strokeStyle = `hsl(340, 40%, 60%, ${0.08 + l * 0.02})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < sides; i++) {
      const angle = (i * Math.PI * 2) / sides - Math.PI / 2;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Level label
    if (l % 2 === 0) {
      ctx.fillStyle = `hsl(220, 15%, 55%)`;
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${(l / levels) * 100}%`, cx + 8, cy - r + 14);
    }
  }

  // Axis lines
  ctx.strokeStyle = 'hsl(340, 40%, 60%, 0.2)';
  ctx.lineWidth = 1;
  for (let i = 0; i < sides; i++) {
    const angle = (i * Math.PI * 2) / sides - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + maxR * Math.cos(angle), cy + maxR * Math.sin(angle));
    ctx.stroke();
  }

  // Data polygon
  const points = radarData.map((d, i) => {
    const angle = (i * Math.PI * 2) / sides - Math.PI / 2;
    const r = (d.value / 100) * maxR;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  });

  // Gradient fill
  const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR);
  gradient.addColorStop(0, 'hsl(340, 85%, 65%, 0.4)');
  gradient.addColorStop(1, 'hsl(270, 70%, 60%, 0.15)');

  ctx.beginPath();
  points.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();

  // Border glow
  ctx.beginPath();
  points.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
  ctx.closePath();
  ctx.strokeStyle = 'hsl(340, 85%, 70%)';
  ctx.lineWidth = 2.5;
  ctx.shadowColor = 'hsl(340, 85%, 70%)';
  ctx.shadowBlur = 12;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Data point dots
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
    ctx.fillStyle = radarData[i].color;
    ctx.shadowColor = radarData[i].color;
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = 'white';
    ctx.fill();
  });

  // Axis labels
  ctx.font = 'bold 13px Inter, sans-serif';
  ctx.shadowBlur = 0;
  for (let i = 0; i < sides; i++) {
    const angle = (i * Math.PI * 2) / sides - Math.PI / 2;
    const labelR = maxR + 32;
    const lx = cx + labelR * Math.cos(angle);
    const ly = cy + labelR * Math.sin(angle);

    ctx.fillStyle = radarData[i].color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(radarData[i].label, lx, ly);
    ctx.font = '11px Inter';
    ctx.fillStyle = 'hsl(220, 15%, 60%)';
    ctx.fillText(`${radarData[i].value}%`, lx, ly + 15);
    ctx.font = 'bold 13px Inter, sans-serif';
  }

  // Build legend
  const legendEl = document.getElementById('radar-legend-items');
  if (legendEl && legendEl.children.length === 0) {
    radarData.forEach(d => {
      const item = document.createElement('div');
      item.className = 'legend-item';
      item.innerHTML = `
        <div class="legend-dot" style="background:${d.color}; box-shadow: 0 0 8px ${d.color}"></div>
        <span class="legend-label">${d.label}</span>
        <span class="legend-val">${d.value}%</span>
      `;
      legendEl.appendChild(item);
    });
  }
}

// Draw radar on load
window.addEventListener('load', () => {
  drawRadarChart();
});

// ─── Contact Form ─────────────────────────────
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  btn.textContent = 'กำลังส่ง...';
  btn.disabled = true;
  btn.style.opacity = '0.7';

  // Simulate send
  setTimeout(() => {
    contactForm.reset();
    btn.textContent = '送信する (Send)';
    btn.disabled = false;
    btn.style.opacity = '1';
    formSuccess.classList.add('show');
    setTimeout(() => formSuccess.classList.remove('show'), 4000);
  }, 1500);
});

// ─── Smooth scrolling for all anchor links ────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href').substring(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── Skill bars animate when scrolled into view ─
const skillsBarsSection = document.getElementById('view-bars');
const skillsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateBars();
      skillsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

if (skillsBarsSection) {
  skillsObserver.observe(skillsBarsSection);
}

// ─── Hover sparkle on project cards ───────────
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
  });
});

console.log('%c🌸 Sakura Portfolio Loaded!', 'color: hsl(340, 85%, 75%); font-size: 16px; font-weight: bold;');
console.log('%c「美しいものを作ることへの情熱」', 'color: hsl(45, 90%, 65%); font-style: italic;');
