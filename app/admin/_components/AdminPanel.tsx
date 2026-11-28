"use client";

import { useState } from "react";
import { useConvexAuth, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useAuthActions } from "@convex-dev/auth/react";
import { useOauth, useSignInWithGoogle } from "@convex-dev/auth/methods/google/react";
import { useRouter } from "next/navigation";

// Panels
import HeroAdmin from "./panels/HeroAdmin";
import ProjectsAdmin from "./panels/ProjectsAdmin";
import SkillsAdmin from "./panels/SkillsAdmin";
import ExperienceAdmin from "./panels/ExperienceAdmin";
import AchievementsAdmin from "./panels/AchievementsAdmin";
import SocialsAdmin from "./panels/SocialsAdmin";
import MessagesAdmin from "./panels/MessagesAdmin";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Panel =
  | "hero"
  | "projects"
  | "skills"
  | "experience"
  | "achievements"
  | "socials"
  | "messages";

const PANELS: { id: Panel; label: string; icon: string }[] = [
  { id: "hero", label: "Hero & Bio", icon: "🏠" },
  { id: "projects", label: "Projects", icon: "💻" },
  { id: "skills", label: "Skills Stack", icon: "⚡" },
  { id: "experience", label: "Experience", icon: "💼" },
  { id: "achievements", label: "Achievements", icon: "🏆" },
  { id: "socials", label: "Social Links", icon: "🔗" },
  { id: "messages", label: "Inbox Messages", icon: "📬" },
];

function GoogleLoginScreen() {
  const { signIn } = useSignInWithGoogle(api.auth);
  const { flowError } = useOauth();
  const [startError, setStartError] = useState<string | null>(null);

  const flowErrorMessage =
    flowError === null
      ? null
      : {
          ACCESS_DENIED: "Google sign-in was cancelled.",
          EXPIRED: "This sign-in link expired. Please try again.",
          INVALID_FLOW: "This sign-in could not be completed. Please try again.",
          OTHER_ERROR: "Google sign-in failed. Please try again.",
        }[flowError.error];

  const handleSignIn = async () => {
    setStartError(null);
    const result = await signIn({ redirectTo: `${window.location.origin}/admin` });
    if (result.status === "redirect") return;

    console.error("Google sign-in failed to start:", result.userError.cause);
    setStartError("Could not start Google sign-in. Please try again.");
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0a0a0f] p-4 sm:p-6">
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-violet-600/20 blur-[128px]" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-500/15 blur-[128px]" />

      <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-[#12121c] p-5 shadow-2xl backdrop-blur-xl sm:p-8">
        <Link href="/" className="text-sm text-zinc-400 hover:text-white">
          Back
        </Link>

        <div className="mb-6 mt-6 text-center sm:mb-8">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-500/20 bg-violet-500/10 text-2xl shadow-inner">
            🔐
          </div>
          <h1 className="mb-2 text-2xl font-extrabold tracking-tight text-white">
            Admin sign in
          </h1>
          <p className="text-xs leading-relaxed text-zinc-400 sm:text-sm">
            Sign in with the authorized Google account to manage your portfolio.
          </p>
        </div>

        {(startError || flowErrorMessage) && (
          <p
            role="alert"
            className="mb-4 rounded-xl border border-rose-500/20 bg-rose-500/10 p-3 text-xs font-medium text-rose-400"
          >
            {startError || flowErrorMessage}
          </p>
        )}

        <button
          type="button"
          onClick={handleSignIn}
          className="btn-primary flex min-h-12 w-full items-center justify-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all"
        >
          <svg aria-hidden="true" className="size-5" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94a11.05 11.05 0 0 1-4.8 7.24l7.73 6C44.38 38.05 46.98 31.96 46.98 24.55Z" />
            <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19Z" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.73-6c-2.14 1.44-4.89 2.3-8.17 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
          </svg>
          Continue with Google
        </button>

        <p className="mt-6 text-center text-[11px] text-zinc-400">
          Access is restricted to the authorized admin account.
        </p>
      </div>
    </div>
  );
}

export default function AdminPanel() {
  const { isLoading, isAuthenticated } = useConvexAuth();
  const { signOut } = useAuthActions();
  const router = useRouter();
  const [activePanel, setActivePanel] = useState<Panel>("hero");
  const isAdmin = useQuery(api.admin.isAdmin, isAuthenticated ? {} : "skip");

  const handleSignOut = async () => {
    await signOut();
    router.replace("/");
  };

  if (isLoading || (isAuthenticated && isAdmin === undefined)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f] text-zinc-400 font-mono text-sm">
        Checking admin access...
      </div>
    );
  }

  if (!isAuthenticated) return <GoogleLoginScreen />;

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0f] p-4 text-white">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#12121c] p-8 text-center">
          <h1 className="text-xl font-bold">Admin access denied</h1>
          <p className="mt-2 text-sm text-zinc-400">
            This Google account is not authorized to manage the portfolio.
          </p>
          <button
            type="button"
            onClick={handleSignOut}
            className="btn-primary mt-6 min-h-11 rounded-xl px-5 py-2 text-sm font-semibold"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  const PANEL_MAP: Record<Panel, React.ReactNode> = {
    hero: <HeroAdmin />,
    projects: <ProjectsAdmin />,
    skills: <SkillsAdmin />,
    experience: <ExperienceAdmin />,
    achievements: <AchievementsAdmin />,
    socials: <SocialsAdmin />,
    messages: <MessagesAdmin />,
  };

  return (
    <div className="admin-shell min-h-screen min-w-0 bg-[#0a0a0f] text-white">
      {/* Sidebar */}
      <aside className="admin-sidebar w-full shrink-0 border-b border-white/10 bg-[#0d0d14] p-4 md:sticky md:top-0 md:flex md:h-screen md:w-64 md:flex-col md:justify-between md:border-b-0 md:border-r md:p-5">
        <div>
          <div className="mb-4 flex items-center justify-between border-b border-white/5 pb-4 md:mb-6 md:pb-6">
            <span className="font-mono text-lg font-bold text-white flex items-center gap-1">
              <span className="text-violet-400">&lt;</span>
              <span>CMS Admin</span>
              <span className="text-violet-400">/&gt;</span>
            </span>
          </div>

          <nav aria-label="Admin sections" className="admin-nav -mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2 md:block md:space-y-1 md:overflow-visible md:pb-0">
            {PANELS.map(({ id, label, icon }) => (
              <button
                key={id}
                onClick={() => setActivePanel(id)}
                className={`flex min-h-11 shrink-0 snap-start items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-all md:w-full md:gap-3 md:px-3.5 ${
                  activePanel === id
                    ? "button-accent shadow-sm font-semibold"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className="text-base">{icon}</span>
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-4 flex flex-row gap-2 border-t border-white/5 pt-4 md:mt-6 md:flex-col md:pt-6">
          <Link
            href="/"
            className="flex min-h-10 flex-1 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-zinc-400 transition-all hover:bg-white/5 hover:text-white md:flex-none"
          >
            <ArrowUpRight aria-hidden="true" className="size-4" />
            View Live Portfolio
          </Link>
          <button
            onClick={handleSignOut}
            className="flex min-h-10 flex-1 items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-rose-400 transition-all hover:bg-rose-500/10 md:flex-none"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main min-w-0 flex-1 overflow-y-auto bg-[#0a0a0f] p-4 sm:p-6 md:p-10">
        <div className="mx-auto w-full max-w-5xl">
          <div className="mb-6 flex flex-col items-start gap-3 border-b border-white/10 pb-5 sm:mb-8 sm:flex-row sm:items-center sm:justify-between sm:pb-6">
            <h2 className="flex items-center gap-2.5 text-xl font-extrabold text-white sm:text-2xl">
              <span>{PANELS.find((p) => p.id === activePanel)?.icon}</span>
              <span>{PANELS.find((p) => p.id === activePanel)?.label}</span>
            </h2>
            <span className="max-w-full truncate rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono text-zinc-300">
              👤 Authorized Google account
            </span>
          </div>

          <div className="w-full">
            {PANEL_MAP[activePanel]}
          </div>
        </div>
      </main>
    </div>
  );
}
