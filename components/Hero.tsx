"use client";

import { useLayoutEffect, useRef } from "react";
import { AsciiBanner } from "@/components/Ascii";
import { useLanguage } from "@/components/LanguageProvider";
import { gsap, SCRUB } from "@/lib/gsap";
import { motion } from "@/lib/tokens";
import type { Contact, Profile } from "@/lib/types";
import { t } from "@/lib/types";

// Owner: Hero subagent. Load-in stagger, then parallax fade-out on scroll.
export default function Hero({ contact, profile, banner }: { contact: Contact; profile: Profile; banner: string }) {
  const { lang } = useLanguage();
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const hero = ref.current;
    if (!hero) return;
    const mm = gsap.matchMedia(hero);
    mm.add({ motion: motion.mq.motion, desktop: motion.mq.desktop }, (ctx) => {
      const { motion: ok, desktop } = ctx.conditions as Record<string, boolean>;
      // Reduced motion: create nothing, so the hero stays static and visible.
      if (!ok) return;
      // from(): if JS never runs, the content is already visible.
      gsap.from(hero.children, {
        y: motion.distance.md,
        opacity: 0,
        duration: motion.duration.base,
        stagger: motion.stagger.loose,
      });
      // Drift up and fade over exactly one hero-height of scroll.
      gsap.to(hero, {
        y: -(desktop ? motion.distance.lg : motion.distance.md),
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: SCRUB },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} id="top" className="hero">
      <p className="term-line" aria-hidden="true">
        <span className="prompt">$</span> whoami
      </p>
      <AsciiBanner art={banner} label={contact.name.en} />
      <h1 className="hero-name">{t(contact.name, lang)}</h1>
      <p className="hero-tagline">{t(profile.tagline, lang)}</p>
      <a className="btn" href="#projects">
        {t(profile.ui.heroCta, lang)}
      </a>
    </section>
  );
}
