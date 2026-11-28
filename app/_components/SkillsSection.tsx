"use client";

import { useQuery } from "convex/react";
import { Cloud, Code2, Database, Monitor, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { api } from "../../convex/_generated/api";
import Skeleton from "./Skeleton";
import SectionHeading from "./SectionHeading";

const DEMO_SKILLS = [
  { _id: "s1", name: "React / Next.js 15+", category: "Frontend", order: 0 },
  { _id: "s2", name: "TypeScript", category: "Frontend", order: 1 },
  { _id: "s3", name: "Tailwind CSS", category: "Frontend", order: 2 },
  { _id: "s4", name: "Node.js / Express", category: "Backend", order: 0 },
  { _id: "s5", name: "Convex / GraphQL", category: "Backend", order: 1 },
  { _id: "s6", name: "Python / FastAPI", category: "Backend", order: 2 },
  { _id: "s7", name: "PostgreSQL & Prisma", category: "Database", order: 0 },
  { _id: "s8", name: "Redis & Vector DBs", category: "Database", order: 1 },
  { _id: "s9", name: "Docker & Kubernetes", category: "DevOps", order: 0 },
  { _id: "s10", name: "CI/CD & Cloudflare", category: "DevOps", order: 1 },
];

const SKILL_GROUPS: {
  title: string;
  categories: readonly string[];
  Icon: LucideIcon;
}[] = [
  { title: "Languages", categories: ["Languages"], Icon: Code2 },
  { title: "Frontend Development", categories: ["Frontend"], Icon: Monitor },
  { title: "Backend & Databases", categories: ["Backend", "Database"], Icon: Database },
  { title: "Tools & Cloud", categories: ["DevOps", "Tools"], Icon: Cloud },
];

export default function SkillsSection() {
  const skills = useQuery(api.skills.list);

  if (skills === undefined) {
    return (
      <section
        id="skills"
        aria-busy="true"
        className="border-t border-(--border) bg-(--bg-secondary) py-20 sm:py-24"
      >
        <div className="site-container">
          <SectionHeading
            icon={Zap}
            eyebrow="Tech Stack"
            title="Skills & Expertise"
            description="Languages, frameworks, and modern tools I use to build responsive web applications."
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-6 rounded-xl border border-(--border) bg-(--bg-card) p-6">
                <div className="flex items-center justify-between border-b border-(--border) pb-4">
                  <Skeleton className="h-6 w-36 rounded-md" />
                  <Skeleton className="h-6 w-16 rounded-full" />
                </div>
                {[1, 2, 3].map((row) => (
                  <div key={row} className="flex gap-2">
                    <Skeleton className="h-8 w-24 rounded-full" />
                    <Skeleton className="h-8 w-20 rounded-full" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const items = skills.length > 0 ? skills : DEMO_SKILLS;
  const categoriesPresent = [...new Set(items.map((s) => s.category))];
  const knownCategories = new Set(SKILL_GROUPS.flatMap((group) => group.categories));
  const extraGroups = categoriesPresent
    .filter((category) => !knownCategories.has(category))
    .map((category) => ({ title: category, categories: [category], Icon: Code2 }));
  const groups = [...SKILL_GROUPS, ...extraGroups]
    .map((group) => ({
      ...group,
      skills: items
        .filter((skill) => group.categories.includes(skill.category))
        .sort((a, b) => a.order - b.order),
    }))
    .filter((group) => group.skills.length > 0);

  return (
    <section
      id="skills"
      className="border-t border-(--border) bg-(--bg-secondary) py-20 sm:py-24"
    >
      <div className="site-container">
        <SectionHeading
          icon={Zap}
          eyebrow="Tech Stack"
          title="Skills & Expertise"
          description="Languages, frameworks, and modern tools I use to build responsive web applications."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {groups.map(({ title, Icon, skills: groupSkills }) => (
            <article
              key={title}
              className="rounded-xl border border-(--border) bg-(--bg-card) p-6 transition hover:border-sky-500/40 hover:shadow-lg"
            >
              <div className="mb-5 flex items-center justify-between gap-3 border-b border-(--border) pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-(--button-accent-border) bg-(--button-accent-background) text-(--button-accent-text)">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="text-base font-bold text-(--text-primary)">{title}</h3>
                </div>
                <span className="shrink-0 rounded-full bg-sky-500/10 px-2.5 py-1 text-xs font-medium text-(--button-accent-text)">
                  {groupSkills.length} {groupSkills.length === 1 ? "skill" : "skills"}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {groupSkills.map((skill) => (
                  <span
                    key={skill._id}
                    title={skill.name}
                    aria-label={skill.name}
                    className="inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--bg-primary) px-3 py-2 text-sm text-(--text-secondary)"
                  >
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-sky-500" />
                    {skill.name}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
