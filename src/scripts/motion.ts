import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initProjectWheel3D } from './wheel3d';

gsap.registerPlugin(ScrollTrigger);

/**
 * Orquestador de animaciones del portafolio:
 *  - Smooth scroll (Lenis)
 *  - Entrada editorial del Hero (estilo Augen)
 *  - Reveals sobrios al scroll
 *  - Navbar Liquid Glass estilo iOS con píldora deslizante
 *  - Ruleta 3D interactiva (desacoplada del scroll)
 */
export function initMotion() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Smooth Scroll (Lenis)
  let lenis: Lenis | null = null;
  if (!prefersReducedMotion) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // Enlaces internos con scroll suave
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector<HTMLElement>(targetId);
      if (!targetEl) return;

      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(targetEl, { offset: 0, duration: 1.1 });
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 2. Entrada editorial del Hero
  if (!prefersReducedMotion) {
    const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    heroTl
      .from('.hero-meta', { y: -12, opacity: 0, duration: 0.7 })
      .from('.hero-reveal-line', { yPercent: 115, duration: 1.05, stagger: 0.12 }, '-=0.45')
      .from('.hero-fade', { y: 20, opacity: 0, duration: 0.8, stagger: 0.08 }, '-=0.65')
      .from('.hero-portrait', { y: 28, opacity: 0, scale: 0.96, duration: 1.0 }, '-=0.85');

    gsap.to('.hero-portrait-img', {
      yPercent: 10,
      ease: 'none',
      scrollTrigger: {
        trigger: '#inicio',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  // 3. Ruleta 3D de proyectos (independiente del scroll vertical)
  initProjectWheel3D();

  // 4. Reveals sobrios al scroll
  if (!prefersReducedMotion) {
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          once: true,
        },
      });
    });
  }

  // 5. Navbar Liquid Glass con píldora activa deslizante + Botón flotante de idioma
  const nav = document.getElementById('main-nav');
  const langSwitcher = document.getElementById('lang-switcher');
  const navTrack = document.getElementById('nav-links-track');
  const activePill = document.getElementById('nav-active-pill');
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
  const sections = document.querySelectorAll<HTMLElement>('section[id], footer[id]');

  let currentActiveId = 'inicio';

  const moveLiquidPill = (activeId: string, instant = false) => {
    if (!activePill || !navTrack) return;
    const targetLink = navLinks.find((l) => l.dataset.navLink === activeId);

    if (!targetLink) {
      gsap.to(activePill, { opacity: 0, duration: 0.25 });
      return;
    }

    const trackRect = navTrack.getBoundingClientRect();
    const linkRect = targetLink.getBoundingClientRect();
    const x = linkRect.left - trackRect.left;
    const width = linkRect.width;

    if (instant) {
      gsap.set(activePill, { x, width, opacity: 1 });
    } else {
      gsap.to(activePill, {
        x,
        width,
        opacity: 1,
        duration: 0.5,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
  };

  const updateNav = (surface: string, activeId: string, instant = false) => {
    currentActiveId = activeId;
    if (nav) {
      nav.dataset.navSurface = surface;
    }
    if (langSwitcher) {
      langSwitcher.dataset.navSurface = surface;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.navLink === activeId);
    });
    moveLiquidPill(activeId, instant);
  };

  sections.forEach((section) => {
    const surface = section.dataset.surface || 'dark';
    const navTargetId = section.id === 'contacto' ? 'sobre-mi' : section.id;

    ScrollTrigger.create({
      trigger: section,
      start: 'top 35%',
      end: 'bottom 35%',
      onEnter: () => updateNav(surface, navTargetId),
      onEnterBack: () => updateNav(surface, navTargetId),
    });
  });

  requestAnimationFrame(() => updateNav('dark', 'inicio', true));
  document.fonts?.ready.then(() => moveLiquidPill(currentActiveId, true));

  window.addEventListener('portfolio:langchange', () => {
    requestAnimationFrame(() => {
      moveLiquidPill(currentActiveId, true);
      ScrollTrigger.refresh();
    });
  });

  let resizeTimer: number;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      moveLiquidPill(currentActiveId, true);
      ScrollTrigger.refresh();
    }, 180);
  });
}
