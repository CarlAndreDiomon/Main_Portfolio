"use client";

import { useQuery } from "convex/react";
import { Code2, ExternalLink, FolderOpen, Monitor, Star } from "lucide-react";
import { api } from "../../convex/_generated/api";
import Skeleton from "./Skeleton";
import SectionHeading from "./SectionHeading";

const DEMO_PROJECTS = [
  {
    _id: "demo-p1",
    title: "AI-Powered Distributed Analytics Engine",
    description: "High-throughput real-time telemetry processing platform built with Next.js, Rust microservices, and Kafka streaming pipelines.",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    tags: ["Next.js", "TypeScript", "TailwindCSS", "Kafka", "PostgreSQL"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    order: 0,
    status: "completed",
  },
  {
    _id: "demo-p2",
    title: "Cloud Native Developer Observability Suite",
    description: "Full-stack monitoring dashboard with distributed tracing, live memory profiling, and automated alerts for serverless architectures.",
    imageUrl: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=800&auto=format&fit=crop",
    tags: ["React", "Convex", "TailwindCSS", "GraphQL", "Docker"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    order: 1,
    status: "completed",
  },
  {
    _id: "demo-p3",
    title: "Neural Canvas - Generative Design Studio",
    description: "Collaborative vector graphics playground integrated with diffusion models and real-time multiplayer WebRTC rooms.",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    tags: ["Next.js", "WebSockets", "TailwindCSS", "Three.js", "PyTorch"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
    order: 2,
    status: "in-progress",
  },
];

const STATUS_BADGES: Record<string, string> = {
  completed: "border-emerald-500/30 bg-emerald-500/10",
  "in-progress": "border-amber-500/30 bg-amber-500/10",
  archived: "border-(--border) bg-(--bg-secondary)",
};

export default function ProjectsSection() {
  const projects = useQuery(api.projects.list);

  if (projects === undefined) {
    return (
      <section
        id="projects"
        aria-busy="true"
        className="border-t border-(--border) bg-(--bg-primary) py-20 sm:py-24"
      >
        <div className="site-container">
          <SectionHeading
            icon={FolderOpen}
            eyebrow="Portfolio"
            title="Featured Projects"
            description="A curated collection of web applications, real-time systems, and collaborative platforms."
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="overflow-hidden rounded-xl border border-(--border) bg-(--bg-card)">
                <Skeleton className="aspect-video w-full" />
                <div className="space-y-4 p-5">
                  <Skeleton className="h-5 w-3/4 rounded-md" />
                  <Skeleton className="h-4 w-full rounded-md" />
                  <Skeleton className="h-4 w-5/6 rounded-md" />
                  <div className="flex gap-2 pt-1">
                    <Skeleton className="h-6 w-16 rounded-full" />
                    <Skeleton className="h-6 w-20 rounded-full" />
                    <Skeleton className="h-6 w-14 rounded-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const items = projects.length > 0 ? projects : DEMO_PROJECTS;
  const sorted = [...items].sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return a.order - b.order;
  });

  return (
    <section
      id="projects"
      className="border-t border-(--border) bg-(--bg-primary) py-20 sm:py-24"
    >
      <div className="site-container">
        <SectionHeading
          icon={FolderOpen}
          eyebrow="Portfolio"
          title="Featured Projects"
          description="A curated collection of web applications, real-time systems, and collaborative platforms."
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sorted.map((p) => (
            <article
              key={p._id}
              className="group flex flex-col overflow-hidden rounded-xl border border-(--border) bg-(--bg-card) transition duration-200 hover:-translate-y-1 hover:border-sky-500/40 hover:shadow-lg"
            >
              <div className="relative m-3 mb-0 aspect-video overflow-hidden rounded-lg border border-(--border) bg-(--bg-secondary)">
                {p.imageUrl ? (
                  <img
                    src={p.imageUrl}
                    alt={`${p.title} preview`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-(--text-muted)">
                    <Monitor aria-hidden="true" className="size-10 stroke-1" />
                  </div>
                )}
                {p.featured && (
                  <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-(--button-accent-border) bg-(--bg-card)/90 px-2.5 py-1 text-[11px] font-semibold text-(--button-accent-text) backdrop-blur-sm">
                    <Star aria-hidden="true" className="size-3.5 fill-current" />
                    Featured
                  </span>
                )}
              </div>

              <div className="flex grow flex-col p-5">
                <span
                  className={`mb-3 inline-flex self-start rounded-full border px-2.5 py-1 text-[11px] font-semibold capitalize tracking-wide text-(--text-secondary) ${
                    STATUS_BADGES[p.status] ?? STATUS_BADGES.archived
                  }`}
                >
                  {p.status.replaceAll("-", " ")}
                </span>

                <h3 className="mb-2 text-lg font-bold leading-snug text-(--text-primary) transition-colors group-hover:text-(--button-accent-text)">
                  {p.title}
                </h3>

                <p className="mb-5 line-clamp-3 grow text-sm leading-relaxed text-(--text-secondary)">
                  {p.description}
                </p>

                <div className="mb-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-sky-500/20 bg-sky-500/5 px-2.5 py-1 text-xs text-(--text-secondary)"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center gap-2 border-t border-(--border) pt-4">
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button-accent inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition hover:-translate-y-0.5 sm:text-sm"
                    >
                      <ExternalLink aria-hidden="true" className="size-4" />
                      Live Demo
                    </a>
                  )}
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-(--border) bg-(--bg-primary) px-4 py-2.5 text-xs font-medium text-(--text-primary) transition hover:-translate-y-0.5 hover:border-sky-500/40 sm:text-sm"
                    >
                      <Code2 aria-hidden="true" className="size-4" />
                      Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
