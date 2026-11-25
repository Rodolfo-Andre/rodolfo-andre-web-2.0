const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js');

  const targets = Array.from(
    document.querySelectorAll<HTMLElement>('.project-item, .tech-group, .mail, .timeline-item'),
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
    { threshold: 0.1 },
  );

  targets.forEach((target) => observer.observe(target));

  const showVisible = () => {
    for (const target of targets) {
      if (!target.classList.contains('in') && target.getBoundingClientRect().top < innerHeight * 0.92) {
        target.classList.add('in');
      }
    }
  };

  addEventListener('resize', showVisible);
  addEventListener('load', showVisible);
  showVisible();
}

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
