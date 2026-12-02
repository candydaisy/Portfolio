"use client";

import { AsciiBox } from "@/components/Ascii";
import { useLanguage } from "@/components/LanguageProvider";
import type { Profile } from "@/lib/types";
import { t } from "@/lib/types";

// Owner: About subagent. Reveal at 85% viewport, 760 ms, no replay.
export default function About({ profile }: { profile: Profile }) {
  const { lang } = useLanguage();
  return (
    <AsciiBox id="about" title={t(profile.ui.sections.about, lang).toUpperCase()}>
      <p className="prose">{t(profile.about, lang)}</p>
    </AsciiBox>
  );
}
