(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !window.gsap) return;

  gsap.registerPlugin(ScrollTrigger);

  const heroLines = document.querySelectorAll(".hero-name > span");
  gsap.from(heroLines, { yPercent: 110, opacity: 0, duration: 1.15, stagger: 0.13, ease: "power4.out", delay: 0.15 });
  gsap.from([".hero-kicker", ".hero-statement", ".hero-actions", ".hero-top", ".scroll-cue"], {
    opacity: 0, y: 18, duration: 0.8, stagger: 0.1, ease: "power2.out", delay: 0.55
  });

  gsap.utils.toArray(".section:not(.hero) .display-heading, .section-label, .journey-row, .experience-item, .mentor-block, .education-list article, .project-placeholder, .contact-layout").forEach(element => {
    gsap.from(element, {
      opacity: 0, y: 28, duration: 0.8, ease: "power2.out",
      scrollTrigger: { trigger: element, start: "top 88%", once: true }
    });
  });

  gsap.utils.toArray(".explore-words span").forEach((word, index) => {
    gsap.from(word, {
      x: index % 2 ? 30 : -30, opacity: 0, duration: 0.7, ease: "power2.out",
      scrollTrigger: { trigger: word, start: "top 92%", once: true }
    });
  });

  const lenis = window.Lenis ? new Lenis({ duration: 1.05, smoothWheel: true }) : null;
  if (lenis) {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener("click", event => {
        const target = document.querySelector(anchor.getAttribute("href"));
        if (!target) return;
        event.preventDefault();
        lenis.scrollTo(target, { offset: -60 });
      });
    });
  }
})();