/**
 * GSAP ScrollTrigger Effects — Parallax Hero, Sequential Services Highlight, Smooth Projects Reveal
 * Safe without pin:true so ancestors with overflow-x:hidden never break layout.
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
          y: 36,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 2. Services: highlight kartu satu per satu mengikuti scroll
      const serviceCards = gsap.utils.toArray('#services .service-card');
      serviceCards.forEach((card) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 65%',
          end: 'bottom 35%',
          toggleClass: 'is-active',
        });
      });
    });
  } catch (err) {
    console.error('ScrollEffects error:', err);
  }
})();
