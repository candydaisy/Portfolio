"use client";

import { AsciiBox } from "@/components/Ascii";
import { useLanguage } from "@/components/LanguageProvider";
import type { Profile, Project } from "@/lib/types";
import { t } from "@/lib/types";

// Owner: Projects subagent. Pinned ~2000px, scrub 1, staggered cards; horizontal on desktop.
export default function Projects({ projects, profile }: { projects: Project[]; profile: Profile }) {
  const { lang } = useLanguage();
  const ui = profile.ui;
  return (
    <AsciiBox id="projects" title={t(ui.sections.projects, lang).toUpperCase()}>
      <div className="project-list">
        {projects.map((project) => {
          const categoryLabel =
            ui.categories[project.category] ??
            ({ en: project.category, th: project.category } as const);
          const links = [
            project.links.github && { href: project.links.github, label: "GitHub" },
            project.links.demo && { href: project.links.demo, label: "Demo" },
            project.links.report && { href: project.links.report, label: "Report" },
          ].filter(Boolean) as Array<{ href: string; label: string }>;

          return (
            <AsciiBox
              key={project.id}
              as="article"
              level={3}
              className="project"
              title={t(project.title, lang)}
              meta={t(categoryLabel, lang).toLowerCase()}
            >
              {(project.date || t(project.role, lang)) && (
                <p className="project-meta">
                  {project.date && <span className="accent">{project.date}</span>}
                  {project.date && t(project.role, lang) && " · "}
                  {t(project.role, lang) && (
                    <>
                      {t(ui.labels.role, lang)}: {t(project.role, lang)}
                    </>
                  )}
                </p>
              )}
              <p className="prose">{t(project.description, lang)}</p>
              <ul className="tags" aria-label={t(ui.labels.stack, lang)}>
                {project.techStack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              {links.length > 0 && (
                <p className="project-links">
                  {links.map((link) => (
                    <a
                      key={link.href}
                      className="btn btn-small"
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </p>
              )}
            </AsciiBox>
          );
        })}
      </div>
    </AsciiBox>
  );
}
