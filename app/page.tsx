import { LandingSidebar } from "@/components/LandingSidebar";
import { LandingSections } from "@/components/LandingSections";
import { GitHubLink } from "@/components/GitHubLink";

export default function Home() {
  return (
    <div className="flex h-screen min-h-screen overflow-hidden bg-gradient-to-br from-zinc-50 via-violet-50/30 to-zinc-50 dark:from-zinc-950 dark:via-violet-950/20 dark:to-zinc-950">
      {/* Left sidebar: scrollable nav */}
      <div className="hidden w-56 shrink-0 lg:block">
        <LandingSidebar />
      </div>

      {/* Main: scrollable content */}
      <div className="min-w-0 flex-1 overflow-y-auto overflow-x-hidden">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <LandingSections />
          {/* Spacer so last section isn't hidden behind GitHub button */}
          <div className="h-20" />
        </div>
      </div>

      {/* Bottom right: GitHub link */}
      <GitHubLink />

      {/* Mobile: floating nav (compact) */}
      <div className="fixed bottom-20 left-4 right-4 z-40 flex justify-center lg:hidden">
        <nav className="flex gap-2 overflow-x-auto rounded-2xl border border-violet-200/80 bg-white/95 px-3 py-2 shadow-lg dark:border-violet-800 dark:bg-zinc-900/95">
          <a
            href="#hero"
            className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium text-violet-700 dark:text-violet-300"
          >
            Intro
          </a>
          <a
            href="#reel-summary"
            className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium text-violet-700 dark:text-violet-300"
          >
            Reel
          </a>
          <a
            href="#demand-validation"
            className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium text-violet-700 dark:text-violet-300"
          >
            Validation
          </a>
          <a
            href="#lean-startup"
            className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium text-violet-700 dark:text-violet-300"
          >
            Lean
          </a>
          <a
            href="#bible-mvp"
            className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium text-violet-700 dark:text-violet-300"
          >
            Bible MVP
          </a>
          <a
            href="#validation-ideas"
            className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium text-violet-700 dark:text-violet-300"
          >
            Top 10
          </a>
          <a
            href="#case-study"
            className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium text-violet-700 dark:text-violet-300"
          >
            Case Study
          </a>
          <a
            href="#quick-path"
            className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium text-violet-700 dark:text-violet-300"
          >
            Path
          </a>
        </nav>
      </div>
    </div>
  );
}
