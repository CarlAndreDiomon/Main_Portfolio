"use client";

import { useQuery } from "convex/react";
import { Building2, GraduationCap, MapPin } from "lucide-react";
import { api } from "../../convex/_generated/api";
import Skeleton from "./Skeleton";
import SectionHeading from "./SectionHeading";

const DEMO_EXPERIENCE = [
  {
    _id: "exp-1",
    role: "Senior Full-Stack Engineer",
    company: "VentureScale Inc.",
    dateLabel: "",
    location: "Remote",
    description:
      "Spearheaded core platform modernization to Next.js and serverless microservices. Scaled throughput to 50k+ daily active users while reducing latency by 42%.",
    startDate: "2023",
    endDate: undefined,
    highlights: [],
    tags: ["Next.js", "TypeScript", "Convex", "TailwindCSS", "AWS"],
    order: 0,
  },
  {
    _id: "exp-2",
    role: "Product Engineer",
    company: "Nexus Labs",
    dateLabel: "",
    location: "Singapore / Hybrid",
    description:
      "Architected real-time collaboration canvas and interactive dashboard features. Mentored 4 junior engineers and implemented end-to-end automated testing pipelines.",
    startDate: "2021",
    endDate: "2023",
    highlights: [],
    tags: ["React", "Node.js", "GraphQL", "Docker", "TailwindCSS"],
    order: 1,
  },
  {
    _id: "exp-3",
    role: "Frontend Developer",
    company: "CloudWave Studio",
    dateLabel: "",
    location: "Philippines",
    description:
      "Developed high-converting web applications, bespoke design systems, and responsive landing pages for international clients.",
    startDate: "2019",
    endDate: "2021",
    highlights: [],
    tags: ["JavaScript", "HTML/CSS", "REST APIs", "Figma"],
    order: 2,
  },
];

export default function ExperienceSection() {
  const experience = useQuery(api.experience.list);

  if (experience === undefined) {
    return (
      <section
        id="experience"
        aria-busy="true"
        className="border-t border-(--border) bg-(--bg-primary) py-20 sm:py-24"
      >
        <div className="site-container max-w-4xl">
          <SectionHeading
            icon={GraduationCap}
            eyebrow="Journey"
            title="Education & Experience"
            description="Academic foundation, system architecture leadership, and hands-on web development."
          />
          <div className="space-y-6 pl-10 md:pl-0">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-4 rounded-xl border border-(--border) bg-(--bg-card) p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Skeleton className="h-6 w-48 rounded-md" />
                  <Skeleton className="h-6 w-32 rounded-full" />
                </div>
                <Skeleton className="h-4 w-full rounded-md" />
                <Skeleton className="h-4 w-[88%] rounded-md" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const items = experience.length > 0 ? experience : DEMO_EXPERIENCE;
  const sorted = [...items].sort((a, b) => a.order - b.order);

  return (
    <section
      id="experience"
      className="border-t border-(--border) bg-(--bg-primary) py-20 sm:py-24"
    >
      <div className="site-container max-w-4xl">
        <SectionHeading
          icon={GraduationCap}
          eyebrow="Journey"
          title="Education & Experience"
          description="Academic foundation, system architecture leadership, and hands-on web development."
        />

        <div className="relative mx-auto max-w-4xl">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-[0.9375rem] top-4 z-0 w-0.5 rounded-full bg-sky-500/35 md:left-[9.1875rem]"
          />
          <div className="space-y-6">
            {sorted.map((exp) => (
              <article
                key={exp._id}
                className="group relative z-10 grid gap-y-3 pl-10 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-x-10 md:pl-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-[0.6875rem] top-7 size-3 rounded-full border-2 border-sky-500 bg-(--bg-card) transition-transform group-hover:scale-125 md:left-[8.875rem]"
                />
                <div className="md:pt-6 md:text-right">
                  <span className="inline-flex rounded-full border border-sky-500/20 bg-sky-500/5 px-3 py-1.5 text-xs font-semibold text-(--button-accent-text)">
                    {exp.startDate} — {exp.endDate ?? "Present"}
                  </span>
                </div>

                <div className="rounded-xl border border-(--border) bg-(--bg-card) p-5 transition hover:border-sky-500/40 hover:shadow-lg sm:p-6">
                  <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-(--text-primary) transition-colors group-hover:text-(--button-accent-text)">
                        {exp.role}
                      </h3>
                      {exp.dateLabel && (
                        <span className="mt-2 inline-flex rounded-full border border-sky-500/20 bg-sky-500/5 px-2.5 py-1 text-[11px] font-semibold text-(--button-accent-text)">
                          {exp.dateLabel}
                        </span>
                      )}
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-(--button-accent-text)">
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 aria-hidden="true" className="size-4" />
                          {exp.company}
                        </span>
                        {exp.location && (
                          <span className="inline-flex items-center gap-1 text-(--text-secondary)">
                            <MapPin aria-hidden="true" className="size-3.5" />
                            {exp.location}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  <p className="mb-5 text-sm leading-relaxed text-(--text-secondary) sm:text-base">
                    {exp.description}
                  </p>

                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul aria-label="Highlights" className="mb-5 space-y-2">
                      {exp.highlights.map((highlight, index) => (
                        <li
                          key={`${highlight}-${index}`}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-(--text-secondary)"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-sky-500"
                          />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}

                  {exp.tags && exp.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 border-t border-(--border) pt-4">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-(--border) bg-(--bg-primary) px-2.5 py-1 text-xs text-(--text-secondary)"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
