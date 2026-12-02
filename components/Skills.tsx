"use client";

import { useLayoutEffect } from "react";
import { AsciiBox } from "@/components/Ascii";
import { useLanguage } from "@/components/LanguageProvider";
import { gsap } from "@/lib/gsap";
import { motion } from "@/lib/tokens";
import type { Profile } from "@/lib/types";
import { t } from "@/lib/types";

// Owner: Skills + Contact subagent.
export default function Skills({ profile }: { profile: Profile }) {
  const { lang } = useLanguage();

  useLayoutEffect(() => {
    const section = document.getElementById("skills");
    if (!section) return;
    const mm = gsap.matchMedia(section);
    // Reduced-motion users match nothing here and keep the static tags.
    mm.add(motion.mq.motion, () => {
      gsap.from(".tags li", {
        scale: 0.6,
        opacity: 0,
        duration: motion.duration.fast,
        stagger: motion.stagger.tight,
        ease: "back.out(2)",
        scrollTrigger: { trigger: section, start: motion.start.enter, once: true },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <AsciiBox id="skills" title={t(profile.ui.sections.skills, lang).toUpperCase()}>
      <ul className="tree">
        {profile.skills.map((group) => (
          <li key={t(group.group, "en")}>
            <strong>{t(group.group, lang)}</strong>
            <ul className="tags">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </AsciiBox>
  );
}
