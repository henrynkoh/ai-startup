"use client";

import { landingSections } from "@/lib/data";

export function LandingSidebar() {
  return (
    <aside
      className="flex h-full min-h-0 flex-col overflow-y-auto border-r border-violet-200/60 bg-white/80 py-6 pl-4 pr-3 dark:border-violet-900/40 dark:bg-zinc-950/80"
      aria-label="Page sections"
    >
      <nav className="flex flex-col gap-0.5">
        {landingSections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className="rounded-lg px-3 py-2 text-sm font-medium text-violet-700 transition-colors hover:bg-violet-100 hover:text-violet-900 dark:text-violet-300 dark:hover:bg-violet-900/40 dark:hover:text-violet-100"
          >
            {label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
