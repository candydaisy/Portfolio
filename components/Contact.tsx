"use client";

import AgeDisplay from "@/components/AgeDisplay";
import { AsciiBox } from "@/components/Ascii";
import { useLanguage } from "@/components/LanguageProvider";
import { formatDate } from "@/lib/age";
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
