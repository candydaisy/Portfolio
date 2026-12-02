"use client";

import { useLayoutEffect, useRef } from "react";
import { AsciiBox } from "@/components/Ascii";
import { useLanguage } from "@/components/LanguageProvider";
import type { Profile, Project } from "@/lib/types";
import { t } from "@/lib/types";
import { gsap, ScrollTrigger, SCRUB } from "@/lib/gsap";
import { motion } from "@/lib/tokens";

// Desktop: box pins below the top bar and the cards scroll up inside it; elsewhere a plain list with reveals.
export default function Projects({ projects, profile }: { projects: Project[]; profile: Profile }) {
  const { lang } = useLanguage();
  const ui = profile.ui;
  const listRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    // AsciiBox takes no ref, so reach the section through the list.
    const section = list?.closest<HTMLElement>("#projects");
    if (!list || !section) return;
    const cards = gsap.utils.toArray<HTMLElement>(".project", list);
    const mm = gsap.matchMedia(section);

    mm.add(
      { motion: motion.mq.motion, desktop: motion.mq.desktop },
      ({ conditions }) => {
        if (!conditions?.motion) return; // reduced motion: plain vertical list
        const topbar = () => document.querySelector<HTMLElement>(".topbar")?.offsetHeight ?? 0;

        if (conditions.desktop) {
          section.classList.add("is-gallery");
          gsap.from(cards, {
            y: motion.distance.lg,
            opacity: 0,
            stagger: motion.stagger.base,
            scrollTrigger: { trigger: section, start: motion.start.enter, once: true },
          });
          // Pin below the sticky top bar while the list slides up inside the fixed-height box body.
          const body = list.parentElement!;
          const shift = () => Math.max(0, list.offsetTop + list.offsetHeight - body.clientHeight);
          gsap.to(list, {
            y: () => -shift(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              pin: true,
              start: () => `top ${topbar()}px`,
              end: () => `+=${shift()}`,
              scrub: SCRUB,
              invalidateOnRefresh: true,
            },
          });
          return () => section.classList.remove("is-gallery");
        }

        // Smaller screens: no pin (a pinned column taller than the screen hides cards).
        gsap.set(cards, { y: motion.distance.md, opacity: 0 });
        ScrollTrigger.batch(cards, {
          start: motion.start.reveal,
          once: true,
          onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, stagger: motion.stagger.loose }),
        });
      },
    );
    return () => mm.revert();
  }, []);

  return (
    <AsciiBox id="projects" title={t(ui.sections.projects, lang).toUpperCase()}>
      <div className="project-list" ref={listRef}>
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
