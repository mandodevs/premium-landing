/* ==============================================================
   PREMIUM LANDING — STARTER JS
   Stages:
     1) Lenis smooth scroll
     2) GSAP + ScrollTrigger entrance animations
     3) Lazy YouTube + idle-loaded scheduler (Calendly)
     4) FAQ accordion + anchor smooth-scroll
     5) Tracking (cta_click + lead_booked)
     6) Sticky mobile CTA visibility
   ============================================================== */

/* ===========================================================
   1) LENIS
   =========================================================== */
const lenis = new Lenis({
  duration: 1.1,
  easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});
lenis.on('scroll', () => { if (window.ScrollTrigger) ScrollTrigger.update(); });
(function raf(time) { lenis.raf(time); requestAnimationFrame(raf); })();

/* ===========================================================
   2) GSAP
   =========================================================== */
gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.scrollerProxy(document.body, {
  scrollTop(value) {
    return arguments.length ? lenis.scrollTo(value, { immediate: true }) : window.scrollY;
  },
  getBoundingClientRect() {
    return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
  }
});

// Hero cascade on load
gsap.to('.hero .fade-up', {
  opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
  stagger: 0.1, delay: 0.15,
});

// Sections fade-up on scroll
gsap.utils.toArray('.fade-up').forEach(el => {
  if (el.closest('.hero')) return;
  gsap.to(el, {
    opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
  });
});

// Case rows: reveal with slight body offset
gsap.utils.toArray('.case-row.reveal').forEach(row => {
  gsap.to(row, {
    opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
    scrollTrigger: { trigger: row, start: 'top 80%', toggleActions: 'play none none none' }
  });
  const media = row.querySelector('.case-media');
  const body  = row.querySelector('.case-body');
  if (media && body) {
    gsap.from(body, {
      x: row.classList.contains('flip') ? -20 : 20,
      duration: 0.9, ease: 'power2.out', delay: 0.1,
      scrollTrigger: { trigger: row, start: 'top 80%', toggleActions: 'play none none none' }
    });
  }
});

// Stats count-up
gsap.utils.toArray('.stat-num').forEach(el => {
  const target = parseInt(el.dataset.target, 10);
  const prefix = el.dataset.prefix || '';
  const counter = { val: 0 };
  gsap.to(counter, {
    val: target, duration: 1.6, ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
    onUpdate() { el.textContent = prefix + Math.round(counter.val); }
  });
});

// Subtle pulse on the HERO CTA only — other CTAs stay calm
const heroCta = document.querySelector('.hero [data-cta]');
if (heroCta) {
  gsap.to(heroCta, {
    boxShadow: '0 14px 50px rgba(201,151,42,.55)',
    duration: 1.6, yoyo: true, repeat: -1, ease: 'sine.inOut',
    scrollTrigger: { trigger: heroCta, start: 'top 90%', toggleActions: 'play pause resume pause' }
  });
}

/* ===========================================================
   3) LAZY YOUTUBE + IDLE-LOADED SCHEDULER
   =========================================================== */
function playYT(el) {
  const iframe = document.createElement('iframe');
  iframe.src = el.dataset.src;
  iframe.allow = 'accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture';
  iframe.allowFullscreen = true;
  iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:none';
  el.parentElement.appendChild(iframe);
  el.remove();
}
window.playYT = playYT;

/*
 * Calendly loader. Replace CAL_URL with your scheduling link.
 * Eager-loaded on idle so the widget is ready by first scroll.
 */
const CAL_URL = '<<REPLACE: https://calendly.com/your-handle/your-event>>';
function loadCal() {
  const wrap = document.getElementById('cal-wrap');
  if (!wrap || wrap.dataset.loaded) return;
  wrap.dataset.loaded = '1';

  wrap.innerHTML = '<div class="calendly-inline-widget" data-url="' + CAL_URL + '" style="min-width:280px;height:700px"></div>';

  if (!document.getElementById('cal-css')) {
    const link = document.createElement('link');
    link.id = 'cal-css';
    link.rel = 'stylesheet';
    link.href = 'https://assets.calendly.com/assets/external/widget.css';
    document.head.appendChild(link);
  }

  if (!window.Calendly) {
    const s = document.createElement('script');
    s.src = 'https://assets.calendly.com/assets/external/widget.js';
    s.async = true;
    document.head.appendChild(s);
  } else {
    window.Calendly.initInlineWidgets();
  }
}
window.loadCal = loadCal;

if ('requestIdleCallback' in window) {
  requestIdleCallback(() => loadCal(), { timeout: 1500 });
} else {
  setTimeout(loadCal, 800);
}

/* ===========================================================
   4) FAQ ACCORDION + ANCHOR SMOOTH-SCROLL
   =========================================================== */
function toggleFaq(btn) {
  const item = btn.parentElement;
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}
window.toggleFaq = toggleFaq;

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -20 });
      }
    }
  });
});

/* ===========================================================
   5) TRACKING
   Pushes to dataLayer (GTM), gtag (GA4), and fbq (Meta Pixel).
   Fallback: console.log for dev / QA.
   =========================================================== */
function emitEvent(name, params) {
  const payload = Object.assign({ event: name, ts: Date.now() }, params || {});
  if (Array.isArray(window.dataLayer)) window.dataLayer.push(payload);
  if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
  if (typeof window.fbq === 'function') {
    window.fbq('trackCustom', name, params || {});
    if (name === 'lead_booked') window.fbq('track', 'Schedule');
  }
  if (!window.dataLayer && !window.gtag && !window.fbq) {
    console.log('[track]', name, params || {});
  }
}

document.querySelectorAll('[data-cta]').forEach(btn => {
  btn.addEventListener('click', () => {
    emitEvent('cta_click', { position: btn.dataset.ctaPos || 'unknown' });
  });
});

window.addEventListener('message', e => {
  const data = e.data;
  if (!data || typeof data !== 'object') return;
  if (data.event && data.event.indexOf('calendly') === 0) {
    if (data.event === 'calendly.event_scheduled') {
      emitEvent('lead_booked', {
        source: 'calendly',
        event_uri: data.payload && data.payload.event && data.payload.event.uri,
      });
    }
  }
});

/* ===========================================================
   6) STICKY MOBILE CTA
   Shown when the hero leaves the viewport. Hidden over the
   final CTA section so it doesn't compete.
   =========================================================== */
const stickyCta = document.querySelector('.sticky-cta');
const heroEl = document.querySelector('.hero');
if (stickyCta && heroEl && window.matchMedia('(max-width: 700px)').matches) {
  const heroObs = new IntersectionObserver(entries => {
    const entry = entries[0];
    if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
      if (!stickyCta.dataset.suppressed) stickyCta.classList.add('visible');
    } else {
      stickyCta.classList.remove('visible');
    }
  }, { threshold: 0 });
  heroObs.observe(heroEl);

  const finalCta = document.querySelector('.final-cta');
  if (finalCta) {
    const finalObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        stickyCta.classList.remove('visible');
        stickyCta.dataset.suppressed = '1';
      } else {
        stickyCta.dataset.suppressed = '';
      }
    }, { threshold: 0.1 });
    finalObs.observe(finalCta);
  }
}
