import { ReactNode } from "react";

interface SectionLayoutProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export function SectionLayout({ title, description, children }: SectionLayoutProps) {
  return (
    <article className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">{title}</h1>
        {description && (
          <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">{description}</p>
        )}
      </div>
      {children}
    </article>
  );
}
