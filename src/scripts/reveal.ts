const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Revelado discreto: solo si el sistema permite movimiento. Si no hay
   IntersectionObserver, `html.js` no se añade y todo queda visible. */
if (!reduceMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js');

  const targets = Array.from(
    document.querySelectorAll<HTMLElement>('.reveal, .tech-group'),
  );

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
  );

  targets.forEach((target) => observer.observe(target));

  const showVisible = () => {
    for (const target of targets) {
      if (!target.classList.contains('in') && target.getBoundingClientRect().top < innerHeight * 0.94) {
        target.classList.add('in');
      }
    }
  };

  addEventListener('resize', showVisible);
  addEventListener('load', showVisible);
  showVisible();
}

/* Barra de progreso: alternativa con rAF donde no existe scroll(). */
if (!reduceMotion && !CSS.supports('animation-timeline: scroll()')) {
  const progress = document.getElementById('prog');

  if (progress) {
    let maxScroll = 0;
    let ticking = false;

    const measureProgress = () => {
      maxScroll = document.documentElement.scrollHeight - innerHeight;
    };

    const updateProgress = () => {
      ticking = false;
      const value = maxScroll > 0 ? scrollY / maxScroll : 0;
      progress.style.transform = `scaleX(${value})`;
    };

    const requestProgress = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateProgress);
    };

    addEventListener('scroll', requestProgress, { passive: true });
    addEventListener('resize', () => {
      measureProgress();
      requestProgress();
    });
    addEventListener('load', () => {
      measureProgress();
      requestProgress();
    });
    measureProgress();
    updateProgress();
  }
}

/* Navegación: marca la sección visible con aria-current="location". */
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav]'));
const sections = navLinks
  .map((link) => document.getElementById(link.dataset.nav ?? ''))
  .filter((section): section is HTMLElement => section !== null);

if (sections.length > 0 && 'IntersectionObserver' in window) {
  const setCurrent = (id: string) => {
    for (const link of navLinks) {
      if (link.dataset.nav === id) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      }
    },
    { rootMargin: '-42% 0px -54% 0px', threshold: 0 },
  );

  sections.forEach((section) => spy.observe(section));
}

/* Galería fijada de Proyectos: al tabular a una tarjeta fuera de pantalla,
   desplaza la sección para que quede visible sin secuestrar el scroll. */
const railSection = document.getElementById('proyectos');
const railItems = railSection
  ? Array.from(railSection.querySelectorAll<HTMLElement>('.project-item'))
  : [];
const pinnedQuery = matchMedia('(min-width: 960px) and (prefers-reduced-motion: no-preference)');

if (railSection && railItems.length > 1) {
  // El foco que llega de un clic o toque no debe mover la página: si se
  // desplazara entre pointerdown y click, la tarjeta se movería bajo el cursor
  // y el enlace «Código» no llegaría a abrirse. Solo se reposiciona el riel
  // cuando el foco viene del teclado (Tab).
  let pointerActive = false;
  railSection.addEventListener('pointerdown', () => {
    pointerActive = true;
  }, { passive: true });
  const clearPointer = () => {
    pointerActive = false;
  };
  addEventListener('pointerup', clearPointer, { passive: true });
  addEventListener('pointercancel', clearPointer, { passive: true });

  railSection.addEventListener('focusin', (event) => {
    if (pointerActive) return;

    const target = event.target instanceof Element ? event.target.closest('.project-item') : null;
    if (!(target instanceof HTMLElement)) return;

    const isPinned =
      pinnedQuery.matches &&
      CSS.supports('animation-timeline: view()') &&
      railSection.offsetHeight > innerHeight + 200;

    if (!isPinned) return;

    const rail = railSection.querySelector<HTMLElement>('.rail');
    const viewport = railSection.querySelector<HTMLElement>('.rail-viewport');
    const first = railItems[0];
    if (!rail || !viewport || !first) return;

    const sectionTop = railSection.getBoundingClientRect().top + scrollY;
    const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0;
    // La animación del rail arranca en `contain 0%` (scroll-padding-top) y
    // termina cuando la sección toca el borde inferior del viewport.
    const start = sectionTop - headerHeight - 16;
    const end = sectionTop + railSection.offsetHeight - innerHeight;
    const maxShift = rail.scrollWidth - viewport.clientWidth;
    const needed = target.offsetLeft - first.offsetLeft;

    if (maxShift <= 0 || end <= start) return;

    const ratio = Math.min(Math.max(needed / maxShift, 0), 1);
    const scrollTarget = start + ratio * (end - start);

    // Tras el foco, el navegador desplaza por su cuenta; se recalcula después.
    requestAnimationFrame(() => {
      window.scrollTo({ top: scrollTarget, behavior: 'auto' });
    });
  });
}

/* Copiar correo: mejora progresiva. Sin JS el botón no existe y el enlace
   mailto sigue siendo suficiente. */
const copyButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-copy]'));

const copyText = async (text: string): Promise<boolean> => {
  if (!navigator.clipboard?.writeText) return false;

  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

for (const button of copyButtons) {
  button.hidden = false;

  let resetTimer = 0;

  button.addEventListener('click', async () => {
    const text = button.dataset.copy ?? '';
    const label = button.querySelector<HTMLElement>('[data-copy-text]');
    if (!label) return;

    const copied = await copyText(text);

    button.dataset.state = copied ? 'copied' : 'error';
    label.textContent = copied
      ? (button.dataset.copiedLabel ?? label.textContent)
      : (button.dataset.errorLabel ?? label.textContent);

    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      delete button.dataset.state;
      label.textContent = button.dataset.label ?? label.textContent;
    }, 2400);
  });
}
