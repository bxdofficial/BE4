/* ===== ByteEgypt Main JS ===== */
'use strict';

/* --- Loading Screen --- */
window.addEventListener('load', () => {
  setTimeout(() => {
    const ls = document.getElementById('loading-screen');
    if (ls) ls.classList.add('hidden');
  }, 2000);
});

/* --- Cursor Glow --- */
const cursorGlow = document.getElementById('cursor-glow');
if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
  document.addEventListener('mousemove', e => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  });
}

/* --- Navbar Scroll --- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
  const backTop = document.getElementById('back-top');
  if (backTop) {
    if (window.scrollY > 400) backTop.classList.add('visible');
    else backTop.classList.remove('visible');
  }
}, { passive: true });

/* --- Hamburger Menu --- */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (mobileMenu.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });
}

/* --- Back to Top --- */
const backTop = document.getElementById('back-top');
if (backTop) backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* --- Smooth Scroll for Anchor Links --- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const el = document.querySelector(id);
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

/* --- Particles --- */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;
  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const count = window.innerWidth < 600 ? 30 : 60;
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(88,101,242,${p.alpha})`;
      ctx.fill();
    });
    // Lines between close particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(88,101,242,${0.08 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* --- Typing Effect --- */
(function initTyping() {
  const el = document.getElementById('typing-text');
  if (!el) return;
  const texts = [
    'كورسات مجانية 🎓',
    'مذاكرة جماعية 📚',
    'AI & Machine Learning 🤖',
    'Cyber Security 🛡️',
    'فرص تدريب وشغل 💼',
    'Problem Solving ⚔️',
    'مجتمع تقني حقيقي 🔥'
  ];
  let ti = 0, ci = 0, deleting = false;
  function type() {
    const current = texts[ti];
    if (!deleting) {
      el.textContent = current.slice(0, ++ci);
      if (ci === current.length) { deleting = true; return setTimeout(type, 2000); }
    } else {
      el.textContent = current.slice(0, --ci);
      if (ci === 0) { deleting = false; ti = (ti + 1) % texts.length; return setTimeout(type, 400); }
    }
    setTimeout(type, deleting ? 40 : 80);
  }
  type();
})();

/* --- Animated Counters --- */
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1800;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString('en') + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* --- Live Stats Animation --- */
function animateLiveStat(el, base, variance) {
  function update() {
    const val = base + Math.floor(Math.random() * variance);
    el.textContent = val;
    setTimeout(update, 3000 + Math.random() * 4000);
  }
  update();
}

/* --- Scroll Reveal --- */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const counterEls = document.querySelectorAll('[data-count]');
  const liveEls = document.querySelectorAll('[data-live]');
  const countered = new Set();
  const lived = new Set();

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countered.has(entry.target)) {
        countered.add(entry.target);
        const target = parseInt(entry.target.dataset.count);
        const suffix = entry.target.dataset.suffix || '';
        animateCounter(entry.target, target, suffix);
        counterObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const liveObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !lived.has(entry.target)) {
        lived.add(entry.target);
        const base = parseInt(entry.target.dataset.live);
        const variance = parseInt(entry.target.dataset.variance || '10');
        animateLiveStat(entry.target, base, variance);
        liveObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  els.forEach(el => obs.observe(el));
  counterEls.forEach(el => counterObs.observe(el));
  liveEls.forEach(el => liveObs.observe(el));
})();

/* --- Countdown Timers --- */
function initCountdowns() {
  document.querySelectorAll('[data-event-time]').forEach(container => {
    const targetStr = container.dataset.eventTime;
    const target = new Date(targetStr).getTime();

    function update() {
      const now = Date.now();
      const diff = target - now;
      if (diff <= 0) {
        container.querySelector('.cd-days').textContent = '00';
        container.querySelector('.cd-hours').textContent = '00';
        container.querySelector('.cd-mins').textContent = '00';
        container.querySelector('.cd-secs').textContent = '00';
        return;
      }
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      const pad = n => String(n).padStart(2, '0');
      container.querySelector('.cd-days').textContent = pad(days);
      container.querySelector('.cd-hours').textContent = pad(hours);
      container.querySelector('.cd-mins').textContent = pad(mins);
      container.querySelector('.cd-secs').textContent = pad(secs);
    }
    update();
    setInterval(update, 1000);
  });
}
initCountdowns();

/* --- Toast Notifications --- */
function showToast(msg, type = 'success', icon = '✅') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

/* --- Copy Discord Link --- */
const copyBtn = document.getElementById('copy-link-btn');
if (copyBtn) {
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText('https://discord.gg/d7xJyFYxg').then(() => {
      showToast('تم نسخ رابط Discord!', 'success', '📋');
    }).catch(() => {
      showToast('حدث خطأ، يرجى المحاولة مجدداً', 'error', '❌');
    });
  });
}

/* --- Verify / Join Form --- */
const verifyForm = document.getElementById('verify-form');
if (verifyForm) {
  verifyForm.addEventListener('submit', async e => {
    e.preventDefault();
    const name = document.getElementById('v-name').value.trim();
    const university = document.getElementById('v-uni').value;
    const year = document.getElementById('v-year').value;
    const interests = [...document.querySelectorAll('.interest-check:checked')].map(el => el.value);

    if (!name || !university || !year) {
      showToast('يرجى ملء جميع الحقول', 'error', '⚠️');
      return;
    }

    const btn = verifyForm.querySelector('.verify-submit');
    btn.textContent = 'جاري التجهيز...';
    btn.disabled = true;

    try {
      const res = await fetch('/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, university, year, interests })
      });
      const data = await res.json();
      if (data.success) {
        document.getElementById('verify-step-1').classList.remove('active');
        document.getElementById('verify-step-2').classList.add('active');
        setTimeout(() => { window.open(data.redirect, '_blank'); }, 1500);
      } else {
        showToast(data.message || 'حدث خطأ', 'error', '❌');
      }
    } catch {
      showToast('حدث خطأ في الاتصال', 'error', '❌');
    } finally {
      btn.textContent = 'انضم إلى ByteEgypt 🚀';
      btn.disabled = false;
    }
  });
}

/* --- Discord Chat Simulation --- */
(function simulateDiscordChat() {
  const container = document.getElementById('discord-messages');
  if (!container) return;

  const messages = [
    { user: 'أحمد', color: '#5865F2', avatar: 'AH', text: 'في حد عنده حل للـ DP problem دي؟ 🤔', time: 'اليوم' },
    { user: 'سارة', color: '#00D4FF', avatar: 'SR', text: 'أيوه! استخدم memoization وهتبقى O(n)', time: 'اليوم', code: 'def solve(n, memo={}):\n    if n in memo: return memo[n]\n    ...' },
    { user: 'كريم', color: '#22C55E', avatar: 'KR', text: 'كول جداً! شكراً سارة 🙌', time: 'اليوم' },
    { user: 'عمر', color: '#FF6B6B', avatar: 'OM', text: 'جلسة المذاكرة الليلة الساعة 9، هتيجوا؟ 📚', time: 'اليوم' },
    { user: 'نور', color: '#A855F7', avatar: 'NR', text: 'أنا جاي بالتأكيد! ✋', time: 'اليوم' },
  ];

  let shown = 0;
  function addMessage() {
    if (shown >= messages.length) { shown = 0; container.innerHTML = ''; }
    const m = messages[shown++];
    const div = document.createElement('div');
    div.className = 'dc-msg';
    div.innerHTML = `
      <div class="dc-avatar" style="background:${m.color}">${m.avatar}</div>
      <div class="dc-msg-body">
        <div class="dc-msg-header">
          <span class="dc-username" style="color:${m.color}">${m.user}</span>
          <span class="dc-time">${m.time}</span>
        </div>
        <div class="dc-text">${m.text}</div>
        ${m.code ? `<div class="dc-code">${m.code}</div>` : ''}
      </div>`;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    setTimeout(addMessage, 2500 + Math.random() * 1500);
  }
  setTimeout(addMessage, 800);
})();

/* --- Theme Toggle --- */
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
  let light = false;
  themeToggle.addEventListener('click', () => {
    light = !light;
    document.body.classList.toggle('light', light);
    themeToggle.textContent = light ? '🌙' : '☀️';
    showToast(light ? 'تم التفعيل: الوضع الفاتح' : 'تم التفعيل: الوضع الداكن', 'success', light ? '🌙' : '🌑');
  });
}

/* --- Floating random join notification --- */
const joinNames = [
  'أحمد — حاسبات القاهرة',
  'سارة — حاسبات عين شمس',
  'كريم — حاسبات الإسكندرية',
  'نور — حاسبات المنصورة',
  'عمر — حاسبات حلوان',
  'مايا — حاسبات طنطا',
  'يوسف — حاسبات الزقازيق',
  'هاجر — حاسبات بنها'
];
function showJoinNotif() {
  const name = joinNames[Math.floor(Math.random() * joinNames.length)];
  showToast(`${name} انضم/ت للتو! 🎉`, 'success', '🔥');
  setTimeout(showJoinNotif, 15000 + Math.random() * 20000);
}
setTimeout(showJoinNotif, 8000);

/* --- Last Join Countdown --- */
const lastJoinEl = document.getElementById('last-join-time');
if (lastJoinEl) {
  let mins = 22;
  setInterval(() => {
    mins += Math.floor(Math.random() * 5) + 2;
    if (mins > 90) mins = Math.floor(Math.random() * 15) + 5;
    lastJoinEl.textContent = mins;
  }, 10000);
}
