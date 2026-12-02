"use client";

import { AsciiBanner } from "@/components/Ascii";
import { useLanguage } from "@/components/LanguageProvider";
import type { Contact, Profile } from "@/lib/types";
import { t } from "@/lib/types";

// Owner: Hero subagent. Load-in stagger, then parallax fade-out on scroll.
export default function Hero({ contact, profile, banner }: { contact: Contact; profile: Profile; banner: string }) {
  const { lang } = useLanguage();
  return (
    <section id="top" className="hero">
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
