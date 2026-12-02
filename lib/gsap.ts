import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

gsap.defaults({ ease: "power3.out" });
ScrollTrigger.defaults({ anticipatePin: 1 });

// scrub is per-trigger, not a global default; import this instead of hard-coding 1.
export const SCRUB = 1;

export { gsap, ScrollTrigger };
