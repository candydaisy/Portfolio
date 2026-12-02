// Shared motion tokens. Colors, fonts and spacing live as CSS variables in app/globals.css (:root).
export const motion = {
  duration: { fast: 0.5, base: 0.8, reveal: 0.76 },
  stagger: { tight: 0.03, base: 0.12, loose: 0.15 },
  distance: { sm: 20, md: 50, lg: 80 },
  start: { reveal: "top 85%", enter: "top 80%" },
  pinLength: 2000,
  // CSS media queries for gsap.matchMedia()
  mq: {
    motion: "(prefers-reduced-motion: no-preference)",
    desktop: "(min-width: 1024px) and (min-height: 760px)",
  },
} as const;
