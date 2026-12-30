import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getCurrentLang } from './i18n';

/**
 * Ruleta 3D cilíndrica con física de resorte (spring/damping), inercia,
 * parallax interno en portadas, tilt 3D en hover y transiciones animadas de filtros.
 */
export function initProjectWheel3D() {
  const section = document.getElementById('proyectos');
  const stage = document.getElementById('projects-wheel-stage');
  const progressBar = document.getElementById('projects-progress-bar');
  const progressLabel = document.getElementById('projects-progress-label');
  const dotsWrap = document.getElementById('wheel-dots');
  const prevBtn = document.getElementById('wheel-prev') as HTMLButtonElement | null;
  const nextBtn = document.getElementById('wheel-next') as HTMLButtonElement | null;
  const filterBtns = document.querySelectorAll<HTMLButtonElement>('.project-filter-btn');
  const allCards = Array.from(document.querySelectorAll<HTMLElement>('[data-project-card]'));

  if (!stage || allCards.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Estado continuo del carrusel (current persigue a target con amortiguación)
  let currentPos = 0;
  let targetPos = 0;
  let angularVelocity = 0;
  let introSpread = prefersReducedMotion ? 1 : 0;
  let isTransitioningFilter = false;

  // Tilt 3D sutil para la tarjeta frontal en escritorio
  let hoverTiltX = 0;
  let hoverTiltY = 0;
  let currentTiltX = 0;
  let currentTiltY = 0;

  let visibleCards: HTMLElement[] = [...allCards];
  let dotButtons: HTMLButtonElement[] = [];

  // Cachea el elemento multimedia de cada tarjeta para evitar querySelector en cada frame
  const mediaByCard = new Map<HTMLElement, HTMLElement | null>(
    allCards.map((card) => [card, card.querySelector<HTMLElement>('[data-card-media]')])
  );

  // Cachea el ancho de ventana para no forzar reflows en cada frame
  let viewportWidth = window.innerWidth;

  const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));

  // Resistencia elástica (rubber-band) cuando se arrastra más allá de los límites
  const rubberBand = (val: number, min: number, max: number) => {
    if (val < min) {
      const over = min - val;
      return min - over / (1 + over * 2.2);
    }
    if (val > max) {
      const over = val - max;
      return max + over / (1 + over * 2.2);
    }
    return val;
  };

  const buildDots = () => {
    if (!dotsWrap) return;
    const isEn = getCurrentLang() === 'en';
    dotsWrap.innerHTML = '';
    dotButtons = visibleCards.map((_, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wheel-dot';
      btn.setAttribute('aria-label', isEn ? `Go to project ${i + 1}` : `Ir al proyecto ${i + 1}`);
      btn.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(btn);
      return btn;
    });
  };

  const updateControlsUI = () => {
    const total = visibleCards.length;
    if (total === 0) return;

    const maxIndex = Math.max(total - 1, 1);
    const activeIdx = clamp(Math.round(targetPos), 0, total - 1);
    const progressPct = total <= 1 ? 100 : clamp((currentPos / maxIndex) * 100, 0, 100);

    if (progressLabel) {
      progressLabel.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }
    if (progressBar) {
      progressBar.style.width = `${progressPct}%`;
    }
    if (prevBtn) prevBtn.disabled = activeIdx <= 0;
    if (nextBtn) nextBtn.disabled = activeIdx >= total - 1;

    dotButtons.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === activeIdx);
      dot.setAttribute('aria-selected', String(i === activeIdx));
    });
  };

  const renderWheel = () => {
    const total = visibleCards.length;
    if (total === 0) return;

    const isMobile = viewportWidth < 640;
    const isTablet = viewportWidth < 1024;
    const radiusX = (isMobile ? 230 : isTablet ? 345 : 445) * introSpread;
    const depthZ = isMobile ? 200 : 330;
    const maxAngle = isMobile ? 22 : 30;
    const dynamicLean = clamp(angularVelocity * 18, -7, 7);

    visibleCards.forEach((card, i) => {
      const offset = i - currentPos;
      const absOffset = Math.abs(offset);
      const isFront = absOffset < 0.42;

      const angleRad = clamp(offset * 0.62, -1.35, 1.35);
      const x = Math.sin(angleRad) * radiusX + offset * (isMobile ? 24 : 58) * introSpread;
      const z = (Math.cos(Math.min(absOffset, 2.6) * 0.88) - 1) * depthZ + (isFront ? 24 : 0);
      const y = Math.min(absOffset, 2.5) * 18;
      const baseRotateY = clamp(-offset * maxAngle * introSpread, -52, 52);
      const rotateY = baseRotateY + dynamicLean + (isFront ? currentTiltY : 0);
      const rotateX = isFront ? currentTiltX : 0;
      const scale = clamp(1 - absOffset * 0.13, 0.72, 1) * (0.92 + 0.08 * introSpread);
      const opacity = absOffset > 2.35 ? 0 : clamp(1 - absOffset * 0.36, 0.18, 1) * introSpread;
      const zIndex = Math.round(50 - absOffset * 10);

      gsap.set(card, {
        xPercent: -50,
        yPercent: -50,
        x,
        y,
        z,
        rotateX,
        rotateY,
        scale,
        opacity,
        zIndex,
        force3D: true,
        pointerEvents: absOffset > 1.85 ? 'none' : 'auto',
      });

      // Parallax sutil de la imagen/portada interna (solo GPU transform)
      const media = mediaByCard.get(card);
      if (media && !prefersReducedMotion) {
        const parallaxX = clamp(offset * -16, -24, 24);
        gsap.set(media, { x: parallaxX, force3D: true });
      }

      card.classList.toggle('is-front', isFront);
    });

    updateControlsUI();
  };

  // Loop suave impulsado por gsap.ticker (60fps con delta normalizado)
  let isDragging = false;
  let needsRender = true;
  const tick = (_time: number, deltaTime: number) => {
    if (isTransitioningFilter) return;

    const posDelta = Math.abs(targetPos - currentPos);
    const tiltDeltaX = Math.abs(hoverTiltX - currentTiltX);
    const tiltDeltaY = Math.abs(hoverTiltY - currentTiltY);

    if (
      !needsRender &&
      !isDragging &&
      posDelta < 0.0005 &&
      Math.abs(angularVelocity) < 0.0005 &&
      tiltDeltaX < 0.01 &&
      tiltDeltaY < 0.01
    ) {
      return;
    }

    // Normaliza a 60fps para física consistente en pantallas de 60/120/144Hz
    const dt = Math.min(deltaTime / 16.6667, 2.5);
    const prevPos = currentPos;
    const easeFactor = isDragging ? 0.3 : 0.13;
    const alpha = 1 - Math.pow(1 - easeFactor, dt);

    currentPos += (targetPos - currentPos) * alpha;
    if (!isDragging && Math.abs(targetPos - currentPos) < 0.0005) {
      currentPos = targetPos;
    }

    const instantVel = (currentPos - prevPos) / Math.max(dt, 0.01);
    angularVelocity += (instantVel - angularVelocity) * 0.25;
    if (Math.abs(angularVelocity) < 0.0005) angularVelocity = 0;

    // Suavizado del tilt 3D en hover
    const tiltAlpha = 1 - Math.pow(1 - 0.14, dt);
    currentTiltX += (hoverTiltX - currentTiltX) * tiltAlpha;
    currentTiltY += (hoverTiltY - currentTiltY) * tiltAlpha;
    if (tiltDeltaX < 0.01) currentTiltX = hoverTiltX;
    if (tiltDeltaY < 0.01) currentTiltY = hoverTiltY;

    needsRender = false;
    renderWheel();
  };

  gsap.ticker.add(tick);
  window.addEventListener('resize', () => {
    viewportWidth = window.innerWidth;
    needsRender = true;
  });

  const goTo = (targetIndex: number) => {
    const maxIndex = Math.max(visibleCards.length - 1, 0);
    targetPos = clamp(targetIndex, 0, maxIndex);
    if (prefersReducedMotion) {
      currentPos = targetPos;
      renderWheel();
    }
  };

  // Entrada en abanico cuando la sección de proyectos entra en pantalla
  if (!prefersReducedMotion && section) {
    const spreadProxy = { value: 0 };
    ScrollTrigger.create({
      trigger: section,
      start: 'top 78%',
      once: true,
      onEnter: () => {
        gsap.to(spreadProxy, {
          value: 1,
          duration: 0.95,
          ease: 'power3.out',
          onUpdate: () => {
            introSpread = spreadProxy.value;
            needsRender = true;
          },
        });
      },
    });
  } else {
    introSpread = 1;
  }

  // Arrastre con mouse y swipe táctil (con bloqueo de eje vertical en móvil)
  let startX = 0;
  let startY = 0;
  let startTarget = 0;
  let lastX = 0;
  let dragVelocity = 0;
  let hasDragged = false;
  let touchAxis: 'none' | 'x' | 'y' = 'none';

  const onDragStart = (clientX: number, clientY: number) => {
    if (isTransitioningFilter) return;
    isDragging = true;
    hasDragged = false;
    touchAxis = 'none';
    startX = clientX;
    startY = clientY;
    lastX = clientX;
    dragVelocity = 0;
    startTarget = currentPos;
    hoverTiltX = 0;
    hoverTiltY = 0;
  };

  const onDragMove = (clientX: number, clientY: number, isTouch = false) => {
    if (!isDragging) return;

    const dx = clientX - startX;
    const dy = clientY - startY;

    if (isTouch && touchAxis === 'none') {
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        touchAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      }
      if (touchAxis !== 'x') return;
    }

    if (Math.abs(dx) > 8) hasDragged = true;

    dragVelocity = dragVelocity * 0.65 + (lastX - clientX) * 0.35;
    lastX = clientX;

    const sensitivity = window.innerWidth < 640 ? 210 : 275;
    const rawTarget = startTarget + (startX - clientX) / sensitivity;
    const maxIndex = Math.max(visibleCards.length - 1, 0);
    targetPos = rubberBand(rawTarget, 0, maxIndex);
  };

  const onDragEnd = () => {
    if (!isDragging) return;
    isDragging = false;

    const maxIndex = Math.max(visibleCards.length - 1, 0);
    // Impulso proporcional a la velocidad del gesto (permite avanzar 1 o 2 tarjetas con un flick)
    const momentum = clamp(dragVelocity / 28, -1.6, 1.6);
    targetPos = clamp(Math.round(targetPos + momentum), 0, maxIndex);
  };

  stage.addEventListener('mousedown', (e) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    onDragStart(e.clientX, e.clientY);
  });
  window.addEventListener('mousemove', (e) => onDragMove(e.clientX, e.clientY, false));
  window.addEventListener('mouseup', onDragEnd);

  stage.addEventListener(
    'touchstart',
    (e) => {
      if ((e.target as HTMLElement).closest('button, a')) return;
      onDragStart(e.touches[0].clientX, e.touches[0].clientY);
    },
    { passive: true }
  );
  stage.addEventListener(
    'touchmove',
    (e) => onDragMove(e.touches[0].clientX, e.touches[0].clientY, true),
    { passive: true }
  );
  stage.addEventListener('touchend', onDragEnd);

  // Tilt 3D sutil sobre la tarjeta frontal con el puntero (solo escritorio)
  stage.addEventListener('mousemove', (e) => {
    if (isDragging || prefersReducedMotion || window.innerWidth < 1024) return;
    const rect = stage.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    hoverTiltY = clamp(nx * 3.5, -3.5, 3.5);
    hoverTiltX = clamp(-ny * 2.8, -2.8, 2.8);
  });

  stage.addEventListener('mouseleave', () => {
    hoverTiltX = 0;
    hoverTiltY = 0;
  });

  // Clic en tarjetas laterales para girarlas al frente (ignora si hubo arrastre)
  allCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (hasDragged) return;
      if ((e.target as HTMLElement).closest('button, a')) return;
      const idx = visibleCards.indexOf(card);
      if (idx !== -1 && Math.abs(idx - currentPos) >= 0.42) {
        goTo(idx);
      }
    });
  });

  // Botones Anterior / Siguiente
  prevBtn?.addEventListener('click', () => goTo(Math.round(targetPos) - 1));
  nextBtn?.addEventListener('click', () => goTo(Math.round(targetPos) + 1));

  // Navegación con flechas del teclado cuando la sección está visible y el modal cerrado
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const dialog = document.getElementById('case-study-dialog') as HTMLDialogElement | null;
    if (dialog?.open) return;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.65 && rect.bottom > window.innerHeight * 0.35;
    if (!inView) return;

    if (e.key === 'ArrowLeft') goTo(Math.round(targetPos) - 1);
    if (e.key === 'ArrowRight') goTo(Math.round(targetPos) + 1);
  });

  // Filtros Corporativos / Universidad con transición animada
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('is-active')) return;
      const filter = btn.dataset.filter || 'all';

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.classList.toggle('bg-ink-950', active);
        b.classList.toggle('text-white', active);
        b.classList.toggle('bg-white', !active);
        b.classList.toggle('text-ink-950/75', !active);
      });

      const applyFilter = () => {
        allCards.forEach((card) => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.style.display = match ? '' : 'none';
        });
        visibleCards = allCards.filter((el) => el.style.display !== 'none');
        currentPos = 0;
        targetPos = 0;
        angularVelocity = 0;
        buildDots();
      };

      if (prefersReducedMotion) {
        applyFilter();
        renderWheel();
        return;
      }

      isTransitioningFilter = true;
      gsap.to(visibleCards, {
        opacity: 0,
        scale: 0.86,
        y: '+=24',
        duration: 0.24,
        ease: 'power2.in',
        onComplete: () => {
          applyFilter();
          introSpread = 0.25;
          isTransitioningFilter = false;

          const spreadProxy = { value: 0.25 };
          gsap.to(spreadProxy, {
            value: 1,
            duration: 0.6,
            ease: 'power3.out',
            onUpdate: () => {
              introSpread = spreadProxy.value;
              needsRender = true;
            },
          });
        },
      });
    });
  });

  buildDots();
  renderWheel();

  window.addEventListener('portfolio:langchange', () => {
    const isEn = getCurrentLang() === 'en';
    dotButtons.forEach((btn, i) => {
      btn.setAttribute('aria-label', isEn ? `Go to project ${i + 1}` : `Ir al proyecto ${i + 1}`);
    });
  });
}
