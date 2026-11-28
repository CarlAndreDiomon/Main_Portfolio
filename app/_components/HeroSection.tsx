"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import Image from "next/image";
import { api } from "../../convex/_generated/api";
import Skeleton from "./Skeleton";

const PLACEHOLDER = {
  name: "Your Name",
  title: "Product Engineer",
  tagline: "I build things that matter.",
  bio: "Passionate about crafting seamless digital experiences — from system architecture to pixel-perfect UI. I turn ideas into products that scale.",
  location: "Philippines",
  email: "hello@example.com",
  avatarUrl: "",
  avatarImageUrl: "",
  resumeUrl: "",
  resumeFileUrl: null,
};

function SocialIcon({ platform }: { platform: string }) {
  if (platform.toLowerCase() === "github") {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    );
  }

  if (platform.toLowerCase() === "linkedin") {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }

  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export default function HeroSection() {
  const hero = useQuery(api.hero.get);
  const socials = useQuery(api.socials.list);
  const isLoading = hero === undefined;
  const data = hero ?? PLACEHOLDER;
  const imageUrl = data.avatarImageUrl || data.avatarUrl;
  const cvHref = data.resumeFileUrl ? "/api/cv" : data.resumeUrl;
  const socialLinks = [...(socials ?? [])]
    .sort((a, b) => a.order - b.order)
    .slice(0, 3);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  const copyEmail = async () => {
    if (!data.email) return;
    try {
      await navigator.clipboard.writeText(data.email);
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus("idle"), 1800);
    } catch {
      setCopyStatus("error");
    }
  };

  return (
    <section id="hero" aria-busy={isLoading} className="relative flex min-h-[78vh] items-center overflow-hidden bg-(--bg-primary) px-0 pb-16 pt-24 sm:min-h-[92vh] sm:pb-20 sm:pt-28">
      {/* Background glowing gradients */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-violet-500/10 blur-[128px]" />
      <div className="pointer-events-none absolute -right-32 top-1/3 h-[30rem] w-[30rem] rounded-full bg-cyan-500/10 blur-[140px]" />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(var(--hero-dot-color) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          maskImage: "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="site-container home-container relative z-10 grid grid-cols-1 items-center gap-9 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] lg:gap-16">
        <div className="order-2 max-w-3xl lg:order-1">
          {/* Status badge */}
          <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-(--border) bg-(--bg-card) px-3 py-1.5 text-[11px] font-medium tracking-wide text-(--text-secondary) shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for new opportunities
          </div>

          {/* Main heading */}
          <h1 className="mb-3 text-4xl font-bold leading-[1.05] tracking-tight text-(--text-primary) sm:text-5xl lg:text-[3.25rem]">
            {isLoading ? (
              <>
                <span>Hi, I&apos;m </span>
                <Skeleton className="inline-block h-10 w-48 max-w-[55vw] rounded-lg align-middle sm:h-14 sm:w-72" />
              </>
            ) : (
              <>
                Hi, I&apos;m {data.name}
              </>
            )}
          </h1>

          {/* Title row */}
          <div className="mb-2 flex items-center gap-2 text-base font-semibold text-sky-600 sm:text-lg">
            {isLoading ? (
              <Skeleton className="h-5 w-56 max-w-[70vw] rounded-md sm:h-6 sm:w-72" />
            ) : (
              <span>{data.title}</span>
            )}
          </div>

          {/* Tagline */}
          {isLoading ? (
            <Skeleton className="mb-4 h-5 w-full max-w-xl rounded-md" />
          ) : (
            <p className="mb-3 text-sm font-medium leading-relaxed text-(--text-secondary) sm:text-base">
              {data.tagline}
            </p>
          )}

          {/* Bio */}
          {isLoading ? (
            <div className="mb-6 max-w-lg space-y-3">
              <span className="sr-only">Loading profile details</span>
              <div aria-hidden="true" className="space-y-3">
                <Skeleton className="h-4 w-full rounded-md sm:h-5" />
                <Skeleton className="h-4 w-[92%] rounded-md" />
                <Skeleton className="h-4 w-[68%] rounded-md" />
              </div>
            </div>
          ) : (
            <p className="mb-5 max-w-lg text-sm leading-6 text-(--text-secondary) sm:text-[15px] sm:leading-[1.55]">
              {data.bio}
            </p>
          )}

          {/* Meta */}
          <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-(--text-secondary)">
            {isLoading ? (
              <>
                <Skeleton className="h-4 w-28 rounded-md" />
                <Skeleton className="h-4 w-40 rounded-md" />
              </>
            ) : data.location && (
              <span className="inline-flex items-center gap-1.5">
                <svg className="h-3.5 w-3.5 text-sky-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                {data.location}
              </span>
            )}
            {!isLoading && data.email && (
              <div className="inline-flex items-center gap-2">
                <a href={`mailto:${data.email}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-700">
                  <svg className="h-3.5 w-3.5 text-sky-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  {data.email}
                </a>
                <button type="button" onClick={copyEmail} className="inline-flex items-center gap-1 rounded border border-(--border) bg-(--bg-card) px-1.5 py-0.5 text-[10px] transition-colors hover:border-sky-500/40">
                  {copyStatus === "copied" ? "Copied" : "Copy"}
                </button>
                {copyStatus === "error" && (
                  <span className="text-rose-500" role="alert">Clipboard unavailable</span>
                )}
              </div>
            )}
          </div>

          {!isLoading && socialLinks.length > 0 && (
            <div className="mb-4 flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social._id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.platform}
                  title={social.platform}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-(--border) bg-(--bg-card) text-(--text-secondary) transition-all hover:-translate-y-0.5 hover:border-sky-500/40 hover:text-sky-700"
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>
          )}

          {/* CTA buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-sky-600 bg-sky-600 px-5 py-2.5 text-xs font-semibold text-[#fff] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-sky-700"
            >
              View My Work
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-(--border) bg-(--bg-card) px-5 py-2.5 text-xs font-semibold text-(--text-primary) transition-all hover:-translate-y-0.5 hover:border-sky-500/40"
            >
              Get in Touch
            </a>
            {!isLoading && cvHref && (
              <a
                href={cvHref}
                download={data.resumeFileUrl ? "CV.pdf" : undefined}
                target={data.resumeFileUrl ? undefined : "_blank"}
                rel={data.resumeFileUrl ? undefined : "noopener noreferrer"}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold text-sky-700 transition-colors hover:bg-sky-500/10"
              >
                <svg aria-hidden="true" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3" />
                </svg>
                Download CV
              </a>
            )}
          </div>
        </div>

        <div className="relative order-1 mx-auto flex w-full max-w-[16rem] justify-center sm:max-w-[18rem] lg:order-2 lg:mt-6 lg:max-w-[18rem] lg:self-start lg:justify-end">
          <div className="absolute inset-8 rounded-full bg-sky-400/15 blur-3xl" aria-hidden="true" />
          <figure className="relative aspect-4/5 w-full overflow-hidden rounded-2xl border border-(--border) bg-(--bg-card) p-2 shadow-[0_16px_50px_rgba(15,23,42,0.12)]">
            <div className="relative h-full w-full overflow-hidden rounded-xl bg-(--bg-secondary)">
              {imageUrl ? (
                <Image
                  src={imageUrl}
                  alt={`${data.name} portrait`}
                  fill
                  sizes="(max-width: 1023px) 80vw, 400px"
                  className="scale-105 object-cover transition-transform duration-700 ease-out hover:scale-110 motion-reduce:transition-none"
                  style={{ objectPosition: "center 38%" }}
                  loading="eager"
                  unoptimized
                />
              ) : (
                <div className="flex h-full items-center justify-center text-zinc-500" aria-hidden="true">
                  <svg className="h-28 w-28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21a8 8 0 0 1 16 0" />
                  </svg>
                </div>
              )}
            </div>
            <figcaption className="absolute left-4 top-4 flex max-w-[calc(100%-2rem)] items-center gap-1.5 truncate rounded-full border border-(--border) bg-(--bg-primary)/85 px-2.5 py-1.5 text-[10px] font-medium text-(--text-secondary) shadow-sm backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-500" aria-hidden="true" />
              {data.title}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
