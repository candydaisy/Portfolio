"use client";

import { AsciiBox } from "@/components/Ascii";
import { useLanguage } from "@/components/LanguageProvider";
import type { Profile } from "@/lib/types";
import { t } from "@/lib/types";

// Owner: Skills + Contact subagent.
export default function Skills({ profile }: { profile: Profile }) {
  const { lang } = useLanguage();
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
