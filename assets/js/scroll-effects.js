/**
 * GSAP ScrollTrigger Effects — Parallax Hero, Staggered Reveals, Sequential Services Highlight
 * Respects prefers-reduced-motion and never leaves elements stuck at opacity: 0.
 */
(function () {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  try {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Hero Parallax: latar bergerak lebih lambat saat di-scroll
      const heroSection = document.querySelector('#hero');
      const heroFrame = document.querySelector('#hero .bento-frame');
      if (heroSection && heroFrame) {
        gsap.to(heroFrame, {
          y: 40,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 2. Section Headers Reveal
      gsap.utils.toArray('.section-header').forEach((header) => {
        gsap.from(header, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: header,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // 3. Services: stagger reveal + sequential active highlight on scroll
      const serviceCards = gsap.utils.toArray('#services .service-card');
      if (serviceCards.length) {
        gsap.from(serviceCards, {
          y: 26,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#services .services-grid',
            start: 'top 82%',
            once: true,
          },
        });

        serviceCards.forEach((card) => {
          ScrollTrigger.create({
            trigger: card,
            start: 'top 65%',
            end: 'bottom 35%',
            toggleClass: 'is-active',
          });
        });
      }

      // 4. Projects: stagger reveal on scroll
      const projectCards = gsap.utils.toArray('#projects .project-card');
      if (projectCards.length) {
        gsap.from(projectCards, {
          y: 28,
          opacity: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#projects .projects-grid',
            start: 'top 82%',
            once: true,
          },
        });
      }
    });
  } catch (err) {
    console.error('ScrollEffects error:', err);
  }
})();
