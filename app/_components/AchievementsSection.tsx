"use client";

import { useQuery } from "convex/react";
import { Award, CalendarDays, ExternalLink, Rocket, ShieldCheck, Trophy } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { api } from "../../convex/_generated/api";
import Skeleton from "./Skeleton";
import SectionHeading from "./SectionHeading";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  certification: ShieldCheck,
  award: Trophy,
  milestone: Rocket,
};

const DEMO_ACHIEVEMENTS = [
  {
    _id: "ach-1",
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    description: "Demonstrated expertise in designing highly available, cost-efficient, fault-tolerant cloud infrastructure.",
    category: "certification",
    date: "2024",
    credentialUrl: "https://aws.amazon.com",
    placement: "",
    order: 0,
  },
  {
    _id: "ach-2",
    title: "1st Place — Global AI Hackathon",
    issuer: "DevPost & OpenAI",
    description: "Built an autonomous multi-modal agent that accelerates accessibility workflows for web developers.",
    category: "award",
    date: "2023",
    credentialUrl: "https://devpost.com",
    placement: "Champion",
    order: 1,
  },
  {
    _id: "ach-3",
    title: "Meta Certified Advanced Frontend Engineer",
    issuer: "Meta / Coursera",
    description: "Specialized in advanced React architecture, state synchronization, and enterprise performance optimizations.",
    category: "certification",
    date: "2023",
    credentialUrl: "https://coursera.org",
    placement: "",
    order: 2,
  },
];

export default function AchievementsSection() {
  const achievements = useQuery(api.achievements.list);

  if (achievements === undefined) {
    return (
      <section
        id="achievements"
        aria-busy="true"
        className="border-t border-(--border) bg-(--bg-secondary) py-20 sm:py-24"
      >
        <div className="site-container">
          <SectionHeading
            icon={Trophy}
            eyebrow="Milestones"
            title="Achievements & Awards"
            description="Recognitions, certifications, and milestones that reflect what I build and learn."
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-4 rounded-xl border border-(--border) bg-(--bg-card) p-6">
                <div className="flex items-center justify-between">
                  <Skeleton className="size-11 rounded-lg" />
                  <Skeleton className="h-6 w-24 rounded-full" />
                </div>
                <div className="space-y-3">
                  <Skeleton className="h-4 w-24 rounded-md" />
                  <Skeleton className="h-5 w-4/5 rounded-md" />
                  <Skeleton className="h-4 w-2/3 rounded-md" />
                  <Skeleton className="h-4 w-full rounded-md" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const items = achievements.length > 0 ? achievements : DEMO_ACHIEVEMENTS;
  const sorted = [...items].sort((a, b) => a.order - b.order);

  return (
    <section
      id="achievements"
      className="border-t border-(--border) bg-(--bg-secondary) py-20 sm:py-24"
    >
      <div className="site-container">
        <SectionHeading
          icon={Trophy}
          eyebrow="Milestones"
          title="Achievements & Awards"
          description="Recognitions, certifications, and milestones that reflect what I build and learn."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sorted.map((item) => {
            const Icon = CATEGORY_ICONS[item.category] ?? Award;

            return (
              <article
                key={item._id}
                className="flex flex-col rounded-xl border border-(--border) bg-(--bg-card) p-5 transition hover:-translate-y-0.5 hover:border-sky-500/40 hover:shadow-lg"
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-(--button-accent-border) bg-(--button-accent-background) text-(--button-accent-text)">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  {item.placement && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-(--text-secondary)">
                      <Trophy aria-hidden="true" className="size-3.5" />
                      {item.placement}
                    </span>
                  )}
                </div>

                <div className="flex grow flex-col">
                  <span className="mb-1 text-xs font-semibold uppercase tracking-wider text-(--button-accent-text)">
                    {item.category}
                  </span>
                  <h3 className="mb-1 text-base font-bold leading-snug text-(--text-primary)">
                    {item.title}
                  </h3>

                  <p className="mb-2 text-sm font-medium text-(--button-accent-text)">
                    {item.issuer}
                  </p>

                  {item.description && (
                    <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-(--text-secondary)">
                      {item.description}
                    </p>
                  )}

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-(--border) pt-4 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-(--text-secondary)">
                      <CalendarDays aria-hidden="true" className="size-3.5 text-(--button-accent-text)" />
                      {item.date}
                    </span>

                    {item.credentialUrl && (
                      <a
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-(--button-accent-text) transition hover:underline"
                      >
                        Verify
                        <ExternalLink aria-hidden="true" className="size-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
