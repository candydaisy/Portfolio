"use client";

import { useEffect, useState } from "react";
import About from "@/components/About";
import { AsciiBox } from "@/components/Ascii";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import { useLanguage } from "@/components/LanguageProvider";
import Projects from "@/components/Projects";
import ScrollProgress from "@/components/ScrollProgress";
import Skills from "@/components/Skills";
import type { Contact as ContactData, Profile, Project } from "@/lib/types";
import { t } from "@/lib/types";


type PortfolioProps = {
  contact: ContactData;
  projects: Project[];
  profile: Profile;
  banner: string;
};

const NAV_KEYS = [
  "about",
  "education",
  "projects",
  "skills",
  "awards",
  "extracurriculars",
  "contact",
] as const;

export default function Portfolio({ contact, projects, profile, banner }: PortfolioProps) {
  const { lang, setLang } = useLanguage();
  const ui = profile.ui;
  const navKeys = NAV_KEYS.filter((key) => key !== "awards" || profile.awards.length > 0);
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const label = (key: string) => t(ui.sections[key], lang).toUpperCase();

  return (
    <div className="portfolio">
      <ScrollProgress />
      <header className="topbar">
        <a href="#top" className="brand-mark">
          <span className="prompt" aria-hidden="true">
            ~/
          </span>
          {contact.socials.github ? contact.socials.github.split("/").pop() : "portfolio"}
        </a>
        <nav className="nav" aria-label="Primary">
          {navKeys.map((key) => (
            <a key={key} href={`#${key}`}>
              {t(ui.nav[key], lang)}
            </a>
          ))}
        </nav>
        <div className="lang-toggle" role="group" aria-label="Language">
          <span aria-hidden="true">[</span>
          <button
            type="button"
            className={lang === "en" ? "active" : ""}
            aria-pressed={lang === "en"}
            onClick={() => setLang("en")}
          >
            EN
          </button>
          <span aria-hidden="true">|</span>
          <button
            type="button"
            className={lang === "th" ? "active" : ""}
            aria-pressed={lang === "th"}
            onClick={() => setLang("th")}
          >
            TH
          </button>
          <span aria-hidden="true">]</span>
        </div>
      </header>

      <main>
        <Hero contact={contact} profile={profile} banner={banner} />

        <About profile={profile} />

        <AsciiBox id="education" title={label("education")}>
          <ul className="tree">
            {profile.education.map((edu) => (
              <li key={t(edu.school, "en")}>
                <div className="entry-head">
                  <strong>{t(edu.school, lang)}</strong>
                  <span className="meta">{t(edu.years, lang)}</span>
                </div>
                <p>{t(edu.program, lang)}</p>
                {edu.gpa && (
                  <p>
                    {t(ui.labels.gpa, lang)}: <span className="accent">{edu.gpa}</span>
                  </p>
                )}
                {t(edu.highlights, lang) && <p className="muted">{t(edu.highlights, lang)}</p>}
              </li>
            ))}
          </ul>
        </AsciiBox>

        <Projects projects={projects} profile={profile} />

        <Skills profile={profile} />

        {profile.awards.length > 0 && (
          <AsciiBox id="awards" title={label("awards")}>
            <ul className="tree">
              {profile.awards.map((award) => (
                <li key={t(award.title, "en")}>
                  <div className="entry-head">
                    <strong>{t(award.title, lang)}</strong>
                    <span className="meta">{award.year}</span>
                  </div>
                  <p className="muted">{t(award.detail, lang)}</p>
                </li>
              ))}
            </ul>
          </AsciiBox>
        )}

        <AsciiBox id="extracurriculars" title={label("extracurriculars")}>
          <ul className="tree">
            {profile.extracurriculars.map((item) => (
              <li key={t(item.name, "en")}>
                <div className="entry-head">
                  <strong>{t(item.name, lang)}</strong>
                  {item.years && <span className="meta">{item.years}</span>}
                </div>
                {t(item.role, lang) && (
                  <p>
                    {t(ui.labels.role, lang)}: {t(item.role, lang)}
                  </p>
                )}
                {t(item.detail, lang) && <p className="muted">{t(item.detail, lang)}</p>}
              </li>
            ))}
          </ul>
        </AsciiBox>

        <Contact contact={contact} profile={profile} />
      </main>

      <footer className="site-footer">
        <p>
          <span className="prompt" aria-hidden="true">
            $
          </span>{" "}
          echo &quot;© {year ?? "----"} {t(contact.name, lang)}&quot;
          <span className="cursor" aria-hidden="true">
            █
          </span>
        </p>
      </footer>
    </div>
  );
}
