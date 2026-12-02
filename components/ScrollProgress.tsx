"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { motion } from "@/lib/tokens";

// Page-wide progress bar, plus the one place that re-measures every ScrollTrigger when layout shifts.
export default function ScrollProgress() {
  const { lang } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    // Reduced motion: nothing is created and the bar stays at its CSS scaleX(0), i.e. hidden.
    mm.add(motion.mq.motion, () => {
      gsap.to(ref.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: true },
      });
    });
    return () => mm.revert();
  }, []);

  // Fonts, images and the EN/TH switch all change section heights after triggers were measured.
  useEffect(() => {
    let live = true;
    const refresh = () => live && ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      live = false;
      window.removeEventListener("load", refresh);
    };
  }, []);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [lang]);

  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
}
