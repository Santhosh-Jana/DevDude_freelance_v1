/* ============================================================
   devdude — main.js
   All JavaScript: Preloader, Navbar, Typed, Testimonials,
   Contact Form (Formspree AJAX), Scroll-to-top, AOS init
   ============================================================ */

/* ── 1. Preloader ──────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) preloader.classList.add('hide');
  }, 700);
});

/* ── 2. AOS (Animate On Scroll) Init ──────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  AOS.init({
    once: true,
    offset: 60,
    duration: 700,
    easing: 'ease-out-cubic',
  });
});

/* ── 3. Sticky Navbar ──────────────────────────────────────── */
const navbar  = document.getElementById('navbar');
const topBtn  = document.getElementById('top-btn');

window.addEventListener('scroll', () => {
  if (!navbar) return;
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Scroll-to-top button visibility
  if (topBtn) {
    if (window.scrollY > 400) {
      topBtn.classList.add('visible');
    } else {
      topBtn.classList.remove('visible');
    }
  }
});
     
/* ── 4. Scroll-to-top Button ───────────────────────────────── */
if (topBtn) {
  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── 5. Typed / Typewriter Effect ──────────────────────────── */
const words    = ['Freelancers', 'Full-Stack Devs', 'API Builders', 'Your Dev Team'];
let wIdx       = 0;
let cIdx       = 0;
let deleting   = false;
const typedEl  = document.getElementById('typed-word');

function typeWriter() {
  if (!typedEl) return;
  const word = words[wIdx];

  if (!deleting) {
    typedEl.textContent = word.slice(0, cIdx + 1);
    cIdx++;
    if (cIdx === word.length) {
      deleting = true;
      setTimeout(typeWriter, 1800);
      return;
    }
  } else {
    typedEl.textContent = word.slice(0, cIdx - 1);
    cIdx--;
    if (cIdx === 0) {
      deleting = false;
      wIdx = (wIdx + 1) % words.length;
    }
  }

  setTimeout(typeWriter, deleting ? 60 : 100);
}

document.addEventListener('DOMContentLoaded', typeWriter);

/* ── 6. Testimonial Slider ─────────────────────────────────── */
let tCurrent = 0;
const TOTAL_SLIDES = 3;

function goToSlide(idx) {
  const track = document.getElementById('tTrack');
  const dots  = document.querySelectorAll('.t-dot');
  if (!track) return;

  tCurrent = idx;
  track.style.transform = `translateX(-${idx * 100}%)`;

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === idx);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // Dot click
  document.querySelectorAll('.t-dot').forEach(dot => {
    dot.addEventListener('click', () => goToSlide(+dot.dataset.idx));
  });

  // Auto-advance every 5 seconds
  setInterval(() => {
    goToSlide((tCurrent + 1) % TOTAL_SLIDES);
  }, 5000);
});

/* ── 7. Orbit Icons Animation ─────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const r1Icons = document.querySelectorAll('.orbit-icon.r1');
  const r0Icons = document.querySelectorAll('.orbit-icon.r0');
  const R1 = 150, R0 = 200;
  const SPEED_R1 = 0.0006, SPEED_R0 = -0.0004; // rad/ms

  // evenly space starting angles
  const angles1 = Array.from(r1Icons, (_, i) => (i / r1Icons.length) * Math.PI * 2);
  const angles0 = Array.from(r0Icons, (_, i) => (i / r0Icons.length) * Math.PI * 2);

  let last = null;
  function frame(ts) {
    if (!last) last = ts;
    const dt = ts - last;
    last = ts;

    r1Icons.forEach((el, i) => {
      angles1[i] += SPEED_R1 * dt;
      el.style.transform = `translate(${R1 * Math.cos(angles1[i])}px, ${R1 * Math.sin(angles1[i])}px)`;
    });
    r0Icons.forEach((el, i) => {
      angles0[i] += SPEED_R0 * dt;
      el.style.transform = `translate(${R0 * Math.cos(angles0[i])}px, ${R0 * Math.sin(angles0[i])}px)`;
    });
    requestAnimationFrame(frame);
  }
  if (r1Icons.length || r0Icons.length) requestAnimationFrame(frame);
});

/* ── 8. Contact Form — Formspree AJAX ──────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const form       = document.getElementById('contact-form');
  const successMsg = document.getElementById('form-success');
  const submitBtn  = document.getElementById('submit-btn');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Loading state
    submitBtn.innerHTML = '<i class="ri-loader-4-line"></i> Sending…';
    submitBtn.disabled  = true;

    try {
      const res = await fetch(form.action, {
        method:  'POST',
        body:    new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        form.reset();
        if (successMsg) successMsg.style.display = 'block';
        submitBtn.style.display = 'none';
      } else {
        submitBtn.innerHTML = '<i class="ri-send-plane-line"></i> Send Message';
        submitBtn.disabled  = false;
        alert('Oops! Something went wrong. Please try again.');
      }
    } catch {
      submitBtn.innerHTML = '<i class="ri-send-plane-line"></i> Send Message';
      submitBtn.disabled  = false;
      alert('Network error. Please check your connection and try again.');
    }
  });
});
