import "./styles.css";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.documentElement.classList.add("js");

const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -8% 0px",
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
  const parallaxLayers = document.querySelectorAll("[data-depth]");
  let pointerX = 0;
  let pointerY = 0;
  let rafId = null;

  const renderParallax = () => {
    parallaxLayers.forEach((layer) => {
      const depth = Number(layer.dataset.depth || 0.02);
      const x = pointerX * depth;
      const y = pointerY * depth;
      layer.style.setProperty("--mx", `${x}px`);
      layer.style.setProperty("--my", `${y}px`);
    });
    rafId = null;
  };

  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX - window.innerWidth / 2;
    pointerY = event.clientY - window.innerHeight / 2;
    if (!rafId) {
      rafId = window.requestAnimationFrame(renderParallax);
    }
  });
}

const topbar = document.querySelector(".topbar");

const setScrolledState = () => {
  topbar.classList.toggle("is-scrolled", window.scrollY > 24);
};

setScrolledState();
window.addEventListener("scroll", setScrolledState, { passive: true });
