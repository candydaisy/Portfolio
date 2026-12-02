"use client";

import { useLayoutEffect } from "react";
import { AsciiBox } from "@/components/Ascii";
import { useLanguage } from "@/components/LanguageProvider";
import { gsap } from "@/lib/gsap";
import { motion } from "@/lib/tokens";
import type { Profile } from "@/lib/types";
import { t } from "@/lib/types";

// Owner: About subagent. Reveal at 85% viewport, 760 ms, no replay.
export default function About({ profile }: { profile: Profile }) {
  const { lang } = useLanguage();

  useLayoutEffect(() => {
    const box = document.getElementById("about");
    if (!box) return;
    // Scoped to the box, so the selectors below only match its own children.
    const mm = gsap.matchMedia(box);
    // Reduced-motion users never match, so content stays static and visible.
    mm.add(motion.mq.motion, () => {
      gsap.from([".box-head", ".prose"], {
        opacity: 0,
        y: motion.distance.sm,
        duration: motion.duration.reveal,
        stagger: motion.stagger.base,
        scrollTrigger: { trigger: box, start: motion.start.reveal, once: true },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <AsciiBox id="about" title={t(profile.ui.sections.about, lang).toUpperCase()}>
      <p className="prose">{t(profile.about, lang)}</p>
    </AsciiBox>
  );
}
