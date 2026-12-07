/**
 * GSAP ScrollTrigger Effects — Parallax Hero, Pinned Services, Horizontal Projects
 * Respects prefers-reduced-motion and adapts cleanly for mobile.
 */
(function () {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: '(min-width: 960px) and (prefers-reduced-motion: no-preference)',
      isMobile: '(max-width: 959px) and (prefers-reduced-motion: no-preference)',
    },
    (context) => {
      const { isDesktop } = context.conditions;

      // 1. Hero Parallax: latar bergerak lebih lambat dari konten depan saat di-scroll
      const heroSection = document.querySelector('#hero');
      const heroFrame = document.querySelector('#hero .bento-frame');
      if (heroSection && heroFrame) {
        gsap.to(heroFrame, {
          y: isDesktop ? 48 : 20,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (!isDesktop) return;

      // 2. Pinned Section (#services): tahan section di layar, highlight kartu satu per satu
      const servicesSection = document.querySelector('#services');
      const serviceCards = gsap.utils.toArray('#services .service-card');
      if (servicesSection && serviceCards.length > 1) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: servicesSection,
            start: 'top 14%',
            end: () => '+=' + serviceCards.length * 180,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            onUpdate: (self) => {
              const activeIdx = Math.min(
                serviceCards.length - 1,
                Math.floor(self.progress * serviceCards.length)
              );
              serviceCards.forEach((card, i) => {
                card.classList.toggle('is-active', i === activeIdx);
              });
            },
            onLeave: () => serviceCards.forEach((c) => c.classList.remove('is-active')),
            onLeaveBack: () => serviceCards.forEach((c) => c.classList.remove('is-active')),
          },
        });
        tl.to({}, { duration: 1 });
      }

      // 3. Horizontal Scroll (#projects): ubah scroll ke bawah jadi geser kartu ke samping
      const projectsSection = document.querySelector('#projects');
      const projectsGrid = document.querySelector('#projects .projects-grid');
      if (projectsSection && projectsGrid) {
        const cards = projectsGrid.querySelectorAll('.project-card');
        if (cards.length > 2) {
          projectsGrid.classList.add('is-horizontal-scroll');
          const getScrollAmount = () => -(projectsGrid.scrollWidth - projectsSection.clientWidth + 48);

          gsap.to(projectsGrid, {
            x: getScrollAmount,
            ease: 'none',
            scrollTrigger: {
              trigger: projectsSection,
              start: 'top 10%',
              end: () => '+=' + Math.max(400, projectsGrid.scrollWidth - projectsSection.clientWidth),
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });
        }
      }
    }
  );
})();
