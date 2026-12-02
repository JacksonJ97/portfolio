import type { ComponentType, SVGProps } from "react";

import { TypeScript } from "components/icons/typescript";
import { JavaScript } from "components/icons/javascript";
import { Python } from "components/icons/python";
import { SQL } from "components/icons/sql";
import { React } from "components/icons/react";
import { Nextjs } from "components/icons/next";
import { TanStack } from "components/icons/tanstack";
import { TailwindCSS } from "components/icons/tailwindcss";
import { HTML5 } from "components/icons/html";
import { CSS } from "components/icons/css";
import { Django } from "components/icons/django";
import { Nodejs } from "components/icons/node";
import { Expressjs } from "components/icons/express";
import { Hono } from "components/icons/hono";
import { PostgreSQL } from "components/icons/postgresql";
import { Jest } from "components/icons/jest";
import { TestingLibrary } from "components/icons/testing-library";
import { Vitest } from "components/icons/vitest";
import { Pytest } from "components/icons/pytest";
import { Git } from "components/icons/git";
import { Docker } from "components/icons/docker";
import { Vite } from "components/icons/vite";
import { GitHub } from "components/icons/github";
import { Figma } from "components/icons/figma";
import { Postman } from "components/icons/postman";
import { Codex } from "components/icons/codex";
import { ClaudeCode } from "components/icons/claude-code";

type Technology = {
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

type Skill = {
  title: string;
  technologies: Technology[];
};

const skills: Skill[] = [
  {
    title: "Languages",
    technologies: [
      { label: "TypeScript", icon: TypeScript },
      { label: "JavaScript", icon: JavaScript },
      { label: "Python", icon: Python },
      { label: "SQL", icon: SQL },
    ],
  },
  {
    title: "Frontend",
    technologies: [
      { label: "React", icon: React },
      { label: "Next.js", icon: Nextjs },
      { label: "TanStack Query", icon: TanStack },
      { label: "Tailwind CSS", icon: TailwindCSS },
      { label: "HTML", icon: HTML5 },
      { label: "CSS", icon: CSS },
    ],
  },
  {
    title: "Backend",
    technologies: [
      { label: "Django", icon: Django },
      { label: "Node.js", icon: Nodejs },
      { label: "Express.js", icon: Expressjs },
      { label: "Hono", icon: Hono },
      { label: "PostgreSQL", icon: PostgreSQL },
    ],
  },

  {
    title: "Testing",
    technologies: [
      { label: "Jest", icon: Jest },
      { label: "React Testing Library", icon: TestingLibrary },
      { label: "Vitest", icon: Vitest },
      { label: "Pytest", icon: Pytest },
    ],
  },
  {
    title: "Tools",
    technologies: [
      { label: "Git", icon: Git },
      { label: "Docker", icon: Docker },
      { label: "Vite", icon: Vite },
      { label: "GitHub Actions", icon: GitHub },
      { label: "Figma", icon: Figma },
      { label: "Postman", icon: Postman },
      { label: "Codex", icon: Codex },
      { label: "Claude Code", icon: ClaudeCode },
    ],
  },
];

function TechnologyTag({ label, icon: Icon }: Technology) {
  return (
    <div className="flex items-center gap-2 rounded border border-(--border-color) bg-(--background-surface-color) px-3 py-2">
      <Icon aria-hidden="true" className="size-4" />
      <p className="text-xs font-medium">{label}</p>
    </div>
  );
}

function SkillList({ title, technologies }: Skill) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-fira-code text-sm font-medium text-(--text-muted-color)">{title}</h3>
      <ul className="flex flex-wrap items-center gap-2">
        {technologies.map((technology, index) => (
          <li key={index}>
            <TechnologyTag label={technology.label} icon={technology.icon} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="flex flex-col gap-4">
      <h2 className="font-fira-code text-2xl font-medium uppercase">Skills</h2>

      <div className="flex flex-col gap-4">
        {skills.map((item) => (
          <SkillList title={item.title} technologies={item.technologies} key={item.title} />
        ))}
      </div>
    </section>
  );
}
