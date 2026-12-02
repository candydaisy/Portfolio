"use client";

import { useLayoutEffect } from "react";
import AgeDisplay from "@/components/AgeDisplay";
import { AsciiBox } from "@/components/Ascii";
import { useLanguage } from "@/components/LanguageProvider";
import { formatDate } from "@/lib/age";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { motion } from "@/lib/tokens";
import type { Contact as ContactData, Profile } from "@/lib/types";
import { t } from "@/lib/types";

// Owner: Skills + Contact subagent.
const SOCIAL_LABELS: Record<string, string> = {
  github: "GitHub",
  linkedin: "LinkedIn",
  discord: "Discord",
  facebook: "Facebook",
  instagram: "Instagram",
  portfolio: "Portfolio",
};

const DOTS = ".".repeat(120);

function KeyValue({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="kv">
      <dt>{label}</dt>
      <span className="kv-dots" aria-hidden="true">
        {DOTS}
      </span>
      <dd>{children}</dd>
    </div>
  );
}

export default function Contact({ contact, profile }: { contact: ContactData; profile: Profile }) {
  const { lang } = useLanguage();
  const ui = profile.ui;

  useLayoutEffect(() => {
    const section = document.getElementById("contact");
    if (!section) return;
    const mm = gsap.matchMedia(section);
    // Reduced-motion users match nothing here and keep the static box and real age.
    mm.add(motion.mq.motion, () => {
      // once: the last box may never reach mid-screen, so the intro must still finish.
      gsap.from(section, {
        scale: 0.8,
        opacity: 0,
        duration: motion.duration.base,
        scrollTrigger: { trigger: section, start: motion.start.reveal, once: true },
      });

      // The age number from AgeDisplay (the only .accent in this box). Tweening the text node
      // React owns, not textContent, keeps React's own updates landing on the same node; a
      // language switch only touches the "years" label node, so the count is never left stale.
      // shortcut: screen readers can hear partial values during the ~1s count; move the count into AgeDisplay to fix.
      const ageNode = section.querySelector(".accent")?.firstChild;
      if (!ageNode) return;
      ScrollTrigger.create({
        trigger: section,
        start: motion.start.reveal,
        once: true,
        onEnter: () => {
          // AgeDisplay fills the age after mount ("—" before), so read it now, not at setup.
          const target = Number(ageNode.nodeValue);
          if (!Number.isInteger(target) || target <= 0) return;
          const counter = { n: 0 };
          // Not added to the matchMedia context on purpose: a revert mid-count would freeze a partial value.
          gsap.to(counter, {
            n: target,
            duration: motion.duration.base * 1.5,
            ease: "power2.out",
            onUpdate: () => {
              ageNode.nodeValue = String(Math.round(counter.n));
            },
          });
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <AsciiBox id="contact" title={t(ui.sections.contact, lang).toUpperCase()}>
      <dl className="kv-list">
        {contact.telephone && (
          <KeyValue label={t(ui.labels.phone, lang)}>
            <a href={`tel:${contact.telephone.replace(/\s+/g, "")}`}>{contact.telephone}</a>
          </KeyValue>
        )}
        {contact.email && (
          <KeyValue label={t(ui.labels.email, lang)}>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </KeyValue>
        )}
        {contact.dateOfBirth && (
          <>
            <KeyValue label={t(ui.labels.dob, lang)}>{formatDate(contact.dateOfBirth, lang)}</KeyValue>
            <KeyValue label={t(ui.labels.age, lang)}>
              <AgeDisplay dateOfBirth={contact.dateOfBirth} lang={lang} yearsLabel={ui.labels.years} />
            </KeyValue>
          </>
        )}
        <KeyValue label={t(ui.labels.location, lang)}>{t(contact.location, lang)}</KeyValue>
        {Object.entries(contact.socials).map(
          ([key, url]) =>
            url && (
              <KeyValue key={key} label={SOCIAL_LABELS[key] ?? key}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {url.replace(/^https?:\/\/(www\.)?/, "")}
                </a>
              </KeyValue>
            ),
        )}
      </dl>
    </AsciiBox>
  );
}
