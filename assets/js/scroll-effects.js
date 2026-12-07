/**
 * GSAP ScrollTrigger — Restrained Parallax & Editorial Stagger
 * Respects prefers-reduced-motion and clears inline props after reveal.
 */
(function () {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  try {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const heroSection = document.querySelector('#hero');
      const heroFrame = document.querySelector('#hero .bento-frame');
      if (heroSection && heroFrame) {
        gsap.to(heroFrame, {
          y: 28,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.utils.toArray('.section-header, .services-editorial-intro').forEach((header) => {
        gsap.from(header, {
          y: 18,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: header,
            start: 'top 86%',
            once: true,
          },
        });
      });

      const serviceRows = gsap.utils.toArray('#services .service-row');
      if (serviceRows.length) {
        gsap.from(serviceRows, {
          y: 16,
          opacity: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#services .services-list',
            start: 'top 84%',
            once: true,
          },
        });
      }

      const projectCards = gsap.utils.toArray('#projects .project-card');
      if (projectCards.length) {
        gsap.from(projectCards, {
          y: 20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#projects .projects-grid',
            start: 'top 84%',
            once: true,
          },
        });
      }
    });
  } catch (err) {
    console.error('ScrollEffects error:', err);
  }
})();
