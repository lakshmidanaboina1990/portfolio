/**
 * Danaboina Bhulakshmi - Interactive Portfolio Script
 * Pure JavaScript, Zero Bloat, Accessibility & Performance Optimized
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 1. Theme Management (Dark / Light Mode)
  initTheme();

  // 2. Interactive Animated Circuit Background Canvas
  initCircuitCanvas();

  // 3. Mobile Navigation Menu
  initMobileMenu();

  // 4. Scroll Spy & Navbar Blur on Scroll
  initScrollSpy();

  // 5. Modal Controllers (Resume View & Lab Details)
  initModals();

  // 6. Skill Progress Bars Animation on Scroll
  initSkillAnimations();
});

/* ==========================================================================
   THEME TOGGLE SYSTEM (Dark / Light)
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlRoot = document.documentElement;

  // Retrieve saved theme or prefer dark by default
  const savedTheme = localStorage.getItem('db_portfolio_theme') || 'dark';
  setTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlRoot.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
      showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode`);
    });
  }

  function setTheme(theme) {
    htmlRoot.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      htmlRoot.classList.add('dark');
      document.body.classList.remove('bg-slate-50', 'text-slate-900');
      document.body.classList.add('bg-[#080c14]', 'text-slate-100');
    } else {
      htmlRoot.classList.remove('dark');
      document.body.classList.remove('bg-[#080c14]', 'text-slate-100');
      document.body.classList.add('bg-slate-50', 'text-slate-900');
    }
    localStorage.setItem('db_portfolio_theme', theme);
    if (window.lucide) window.lucide.createIcons();
  }
}

/* ==========================================================================
   INTERACTIVE CIRCUIT BACKGROUND CANVAS
   ========================================================================== */
function initCircuitCanvas() {
  const canvas = document.getElementById('circuit-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId;
  let width, height;
  let particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createParticles();
  }

  function createParticles() {
    particles = [];
    const count = Math.floor((width * height) / 22000);
    const particleCount = Math.max(25, Math.min(count, 70));

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.8 + 1,
        color: Math.random() > 0.4 ? '#06b6d4' : '#6366f1',
        pulse: Math.random() * Math.PI,
        speed: 0.02 + Math.random() * 0.02
      });
    }
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const linkColor = isDark ? 'rgba(56, 189, 248, ' : 'rgba(14, 165, 233, ';

    // Draw connecting circuit traces
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 140) {
          const alpha = (1 - dist / 140) * (isDark ? 0.18 : 0.10);
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = linkColor + alpha + ')';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    // Draw particle nodes
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      p.pulse += p.speed;
      const pulseRadius = p.radius + Math.sin(p.pulse) * 0.6;

      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0.5, pulseRadius), 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.shadowBlur = isDark ? 8 : 2;
      ctx.shadowColor = p.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    animationFrameId = requestAnimationFrame(render);
  }

  window.addEventListener('resize', resize);
  resize();
  render();
}

/* ==========================================================================
   MOBILE MENU CONTROLLER
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');
  const closeIcon = document.getElementById('close-icon');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !menu) return;

  function toggleMenu(open) {
    const shouldOpen = open !== undefined ? open : menu.classList.contains('hidden');
    if (shouldOpen) {
      menu.classList.remove('hidden');
      menuIcon?.classList.add('hidden');
      closeIcon?.classList.remove('hidden');
      menuBtn.setAttribute('aria-expanded', 'true');
    } else {
      menu.classList.add('hidden');
      menuIcon?.classList.remove('hidden');
      closeIcon?.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  }

  menuBtn.addEventListener('click', () => toggleMenu());

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !menuBtn.contains(e.target) && !menu.classList.contains('hidden')) {
      toggleMenu(false);
    }
  });
}

/* ==========================================================================
   SCROLL SPY & NAVBAR SHADOW
   ========================================================================== */
function initScrollSpy() {
  const header = document.getElementById('main-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    // Header Blur Effect
    if (window.scrollY > 40) {
      header?.classList.add('shadow-xl', 'bg-slate-950/80');
    } else {
      header?.classList.remove('shadow-xl', 'bg-slate-950/80');
    }

    // Scroll Spy active section
    let currentId = '';
    const scrollPos = window.scrollY + 180;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('bg-cyan-500/20', 'text-cyan-400', 'font-bold');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('bg-cyan-500/20', 'text-cyan-400', 'font-bold');
      }
    });
  });
}

/* ==========================================================================
   MODALS SYSTEM (Resume View & Lab Details)
   ========================================================================== */
function initModals() {
  const resumeModal = document.getElementById('resume-modal');
  const openResumeBtn = document.getElementById('open-resume-btn');
  const openResumeMobileBtn = document.getElementById('open-resume-mobile-btn');
  const closeResumeModalBtn = document.getElementById('close-resume-modal-btn');

  function openResume() {
    if (resumeModal) {
      resumeModal.classList.add('active');
      resumeModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeResume() {
    if (resumeModal) {
      resumeModal.classList.remove('active');
      resumeModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  openResumeBtn?.addEventListener('click', openResume);
  openResumeMobileBtn?.addEventListener('click', openResume);
  closeResumeModalBtn?.addEventListener('click', closeResume);

  resumeModal?.addEventListener('click', (e) => {
    if (e.target === resumeModal) closeResume();
  });

  // Lab Modal close button
  const labModal = document.getElementById('lab-modal');
  const closeLabModalBtn = document.getElementById('close-lab-modal-btn');
  closeLabModalBtn?.addEventListener('click', closeLabModal);

  labModal?.addEventListener('click', (e) => {
    if (e.target === labModal) closeLabModal();
  });

  // Global ESC key to close any modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeResume();
      closeLabModal();
    }
  });
}

function openLabModal(title, description) {
  const labModal = document.getElementById('lab-modal');
  const labTitle = document.getElementById('lab-modal-title');
  const labBody = document.getElementById('lab-modal-body');

  if (labModal && labTitle && labBody) {
    labTitle.textContent = title;
    labBody.innerHTML = `
      <div class="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
        <div class="flex items-center gap-2 text-cyan-400 font-mono font-semibold text-xs">
          <i data-lucide="check-circle" class="w-4 h-4"></i>
          <span>Academic & Lab Curriculum Module</span>
        </div>
        <p class="text-slate-300 leading-relaxed text-xs sm:text-sm">${description}</p>
      </div>
      <div class="space-y-1 text-slate-400 text-xs font-mono">
        <p>• Institution: Vignan's Lara Institute of Technology</p>
        <p>• Department: Electronics & Communication Engineering (ECE)</p>
        <p>• Supervised by: Danaboina Bhulakshmi</p>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
    labModal.classList.add('active');
    labModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
}

function closeLabModal() {
  const labModal = document.getElementById('lab-modal');
  if (labModal) {
    labModal.classList.remove('active');
    labModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

/* ==========================================================================
   SKILL BAR INTERSECTION OBSERVER
   ========================================================================== */
function initSkillAnimations() {
  const skillSection = document.getElementById('skills');
  const skillBars = document.querySelectorAll('.skill-progress-fill');

  if (!skillSection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        skillBars.forEach(bar => {
          // Re-trigger CSS width transition
          bar.style.transform = 'scaleX(1)';
        });
      }
    });
  }, { threshold: 0.2 });

  observer.observe(skillSection);
}

/* ==========================================================================
   COPY TO CLIPBOARD & TOAST NOTIFICATION
   ========================================================================== */
function copyToClipboard(text, successMsg) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMsg || 'Copied to clipboard!');
    }).catch(() => {
      fallbackCopy(text, successMsg);
    });
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.opacity = '0';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    showToast(successMsg || 'Copied to clipboard!');
  } catch (err) {
    showToast('Failed to copy text.');
  }
  document.body.removeChild(textArea);
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* ==========================================================================
   WORKING CONTACT FORM SUBMISSION
   ========================================================================== */
function handleContactSubmit(e) {
  e.preventDefault();
  const form = document.getElementById('contact-form');
  if (!form) return;

  const name = form.elements['name']?.value.trim() || '';
  const email = form.elements['email']?.value.trim() || '';
  const subject = form.elements['subject']?.value.trim() || 'Portfolio Inquiry';
  const message = form.elements['message']?.value.trim() || '';

  if (!name || !email || !message) {
    showToast('Please complete all required fields.');
    return;
  }

  const recipient = 'lakshmidanaboina1990@gmail.com';
  const mailtoBody = encodeURIComponent(
    `Hello Danaboina Bhulakshmi,\n\n${message}\n\nFrom:\nName: ${name}\nEmail: ${email}\n`
  );
  const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject} - from ${name}`);
  const mailtoUrl = `mailto:${recipient}?subject=${mailtoSubject}&body=${mailtoBody}`;

  // Launch email client
  window.location.href = mailtoUrl;

  showToast('Email draft opened in your default email client!');
  form.reset();
}

// Global scope attachment for inline handlers
window.copyToClipboard = copyToClipboard;
window.handleContactSubmit = handleContactSubmit;
window.openLabModal = openLabModal;
window.closeLabModal = closeLabModal;
