import type { ReactNode } from "react";
import { Table, TableRow, TableCell } from "@/components/Table";
import {
  reelSummary,
  demandValidationTechniques,
  quickValidationFramework,
  leanStartupPrinciples,
  buildMeasureLearn,
  bibleAppMvpIdeas,
  recommendedMvpPath,
  bibleValidationIdeas,
  caseStudy,
} from "@/lib/data";

function Section({
  id,
  title,
  subtitle,
  children,
  accent = "violet",
}: {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  accent?: "violet" | "emerald" | "amber" | "rose" | "sky";
}) {
  const accentClasses: Record<string, string> = {
    violet: "border-violet-300 dark:border-violet-700",
    emerald: "border-emerald-300 dark:border-emerald-700",
    amber: "border-amber-300 dark:border-amber-700",
    rose: "border-rose-300 dark:border-rose-700",
    sky: "border-sky-300 dark:border-sky-700",
  };
  return (
    <section
      id={id}
      className="scroll-mt-24 border-l-4 border-transparent pl-4 pr-2 py-10 transition-colors hover:border-violet-300 dark:hover:border-violet-700"
      style={{ scrollMarginTop: "6rem" }}
    >
      <div className={`rounded-2xl border-2 ${accentClasses[accent]} bg-white/90 p-6 shadow-sm dark:bg-zinc-900/90 dark:shadow-none`}>
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">{subtitle}</p>
        )}
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

export function LandingSections() {
  return (
    <div className="space-y-2">
      {/* Hero */}
      <section
        id="hero"
        className="scroll-mt-24 rounded-3xl bg-gradient-to-br from-violet-500 via-violet-600 to-indigo-700 px-8 py-14 text-white shadow-xl"
        style={{ scrollMarginTop: "6rem" }}
      >
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Demand First Guide
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-violet-100">
          Build demand before you build the product. One founder sold an app for $180k in 26 days by
          starting with distribution—not code. This guide puts the full playbook in one place: tables,
          steps, and benchmarks.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#reel-summary"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-violet-700 transition hover:bg-violet-50"
          >
            Start with Reel Summary
          </a>
          <a
            href="#demand-validation"
            className="rounded-full border-2 border-white/80 px-5 py-2.5 text-sm font-semibold transition hover:bg-white/20"
          >
            Validation techniques
          </a>
        </div>
      </section>

      {/* Reel Summary */}
      <Section id="reel-summary" title="Reel Summary" subtitle="Buildercult Instagram reel in one table." accent="violet">
        <Table headers={["Aspect", "Details"]}>
          {reelSummary.map((row) => (
            <TableRow key={row.aspect}>
              <TableCell className="w-48 shrink-0 font-medium text-zinc-800 dark:text-zinc-200">
                {row.aspect}
              </TableCell>
              <TableCell>{row.details}</TableCell>
            </TableRow>
          ))}
        </Table>
      </Section>

      {/* Demand Validation */}
      <Section id="demand-validation" title="Demand Validation" subtitle="Techniques and quick framework." accent="emerald">
        <div className="space-y-6">
          <p className="text-zinc-600 dark:text-zinc-400">
            Confirm real market interest and willingness to pay before building. Most ideas fail from no demand, not bad execution.
          </p>
          <Table
            headers={[
              "Technique",
              "Description",
              "Signals",
              "Effort",
              "Best for",
            ]}
          >
            {demandValidationTechniques.map((t) => (
              <TableRow key={t.technique}>
                <TableCell className="max-w-[200px] font-medium text-zinc-800 dark:text-zinc-200 align-top">
                  {t.technique}
                </TableCell>
                <TableCell className="max-w-[220px] align-top text-zinc-600 dark:text-zinc-400">
                  {t.description}
                </TableCell>
                <TableCell className="max-w-[180px] align-top text-sm">
                  {t.validationSignals}
                </TableCell>
                <TableCell className="whitespace-nowrap align-top">{t.effortCost}</TableCell>
                <TableCell className="align-top">{t.bestFor}</TableCell>
              </TableRow>
            ))}
          </Table>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
            <h3 className="font-semibold text-emerald-900 dark:text-emerald-100">
              {quickValidationFramework.title}
            </h3>
            <ul className="mt-2 list-inside list-decimal space-y-1 text-sm text-emerald-800 dark:text-emerald-200">
              {quickValidationFramework.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-emerald-700 dark:text-emerald-300">
              {quickValidationFramework.note}
            </p>
          </div>
        </div>
      </Section>

      {/* Lean Startup */}
      <Section id="lean-startup" title="Lean Startup" subtitle="5 principles and Build–Measure–Learn loop." accent="amber">
        <div className="space-y-6">
          <Table headers={["Principle", "Description", "Why it matters"]}>
            {leanStartupPrinciples.map((p) => (
              <TableRow key={p.principle}>
                <TableCell className="w-52 font-medium text-zinc-800 dark:text-zinc-200 align-top">
                  {p.principle}
                </TableCell>
                <TableCell className="align-top">{p.description}</TableCell>
                <TableCell className="align-top text-zinc-600 dark:text-zinc-400">
                  {p.why}
                </TableCell>
              </TableRow>
            ))}
          </Table>
          <h3 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200">
            Build–Measure–Learn
          </h3>
          <Table headers={["Phase", "Content"]}>
            {buildMeasureLearn.map((item) => (
              <TableRow key={item.phase}>
                <TableCell className="w-28 font-medium text-zinc-800 dark:text-zinc-200 align-top">
                  {item.phase}
                </TableCell>
                <TableCell className="align-top">{item.content}</TableCell>
              </TableRow>
            ))}
          </Table>
        </div>
      </Section>

      {/* Bible App MVP */}
      <Section id="bible-mvp" title="Bible App MVP" subtitle="Ideas and 4–8 week path." accent="rose">
        <div className="space-y-6">
          <Table
            headers={[
              "Idea",
              "Core problem",
              "Key features",
              "Validation",
              "Effort",
            ]}
          >
            {bibleAppMvpIdeas.map((m) => (
              <TableRow key={m.idea}>
                <TableCell className="max-w-[220px] font-medium text-zinc-800 dark:text-zinc-200 align-top">
                  {m.idea}
                </TableCell>
                <TableCell className="max-w-[180px] align-top text-zinc-600 dark:text-zinc-400">
                  {m.coreProblem}
                </TableCell>
                <TableCell className="max-w-[200px] align-top text-sm">
                  {m.keyFeatures}
                </TableCell>
                <TableCell className="max-w-[160px] align-top text-sm">
                  {m.validationTechnique}
                </TableCell>
                <TableCell className="whitespace-nowrap align-top">{m.effortLevel}</TableCell>
              </TableRow>
            ))}
          </Table>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              recommendedMvpPath.validate,
              recommendedMvpPath.build,
              recommendedMvpPath.launch,
              recommendedMvpPath.iterate,
            ].map((block) => (
              <div
                key={block.title}
                className="rounded-xl border border-rose-200 bg-rose-50/60 p-4 dark:border-rose-900/50 dark:bg-rose-950/30"
              >
                <h4 className="font-semibold text-rose-900 dark:text-rose-100">{block.title}</h4>
                <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-rose-800 dark:text-rose-200">
                  {block.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Top 10 Validation Ideas */}
      <Section id="validation-ideas" title="Top 10 Validation Ideas (Bible App)" subtitle="Ranked tactics with steps and benchmarks." accent="sky">
        <Table
          headers={[
            "#",
            "Idea",
            "Description",
            "Benchmarks",
            "Effort",
          ]}
        >
          {bibleValidationIdeas.map((row) => (
            <TableRow key={row.rank}>
              <TableCell className="w-10 font-bold text-zinc-800 dark:text-zinc-200">
                {row.rank}
              </TableCell>
              <TableCell className="max-w-[200px] font-medium text-zinc-800 dark:text-zinc-200 align-top">
                {row.validationIdea}
              </TableCell>
              <TableCell className="max-w-[240px] align-top text-zinc-600 dark:text-zinc-400">
                {row.description}
              </TableCell>
              <TableCell className="max-w-[200px] align-top text-sm">
                {row.successBenchmarks}
              </TableCell>
              <TableCell className="whitespace-nowrap align-top">{row.effortCost}</TableCell>
            </TableRow>
          ))}
        </Table>
      </Section>

      {/* Case Study: KJV Verse Finder (Kingdom vs Grace) */}
      <Section
        id="case-study"
        title="Case Study"
        subtitle="Start to finish: KJV verse finder for rightly dividing Kingdom Gospel vs Grace Gospel."
        accent="violet"
      >
        <div className="space-y-8">
          {/* App purpose */}
          <div>
            <h3 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200">
              {caseStudy.appPurpose.title}
            </h3>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              <strong>Problem:</strong> {caseStudy.appPurpose.problem}
            </p>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              <strong>Solution:</strong> {caseStudy.appPurpose.solution}
            </p>
          </div>

          {/* Reel application */}
          <div>
            <h3 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200">
              {caseStudy.reelApplication.title}
            </h3>
            <Table headers={["Step", "Application"]}>
              {caseStudy.reelApplication.steps.map(({ step, apply }) => (
                <TableRow key={step}>
                  <TableCell className="w-44 font-medium text-zinc-800 dark:text-zinc-200 align-top">
                    {step}
                  </TableCell>
                  <TableCell className="align-top">{apply}</TableCell>
                </TableRow>
              ))}
            </Table>
          </div>

          {/* Validation techniques application */}
          <div>
            <h3 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200">
              {caseStudy.validationApplication.title}
            </h3>
            <Table headers={["Technique", "Application to this app"]}>
              {caseStudy.validationApplication.techniques.map(({ technique, apply }) => (
                <TableRow key={technique}>
                  <TableCell className="w-52 font-medium text-zinc-800 dark:text-zinc-200 align-top">
                    {technique}
                  </TableCell>
                  <TableCell className="align-top">{apply}</TableCell>
                </TableRow>
              ))}
            </Table>
          </div>

          {/* Lean Startup application */}
          <div>
            <h3 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200">
              {caseStudy.leanApplication.title}
            </h3>
            <p className="mb-3 rounded-lg border border-amber-200 bg-amber-50/80 p-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-100">
              <strong>Hypothesis:</strong> {caseStudy.leanApplication.hypothesis}
            </p>
            <Table headers={["Phase", "Application"]}>
              {caseStudy.leanApplication.bml.map(({ phase, apply }) => (
                <TableRow key={phase}>
                  <TableCell className="w-24 font-medium text-zinc-800 dark:text-zinc-200 align-top">
                    {phase}
                  </TableCell>
                  <TableCell className="align-top">{apply}</TableCell>
                </TableRow>
              ))}
            </Table>
          </div>

          {/* MVP scope */}
          <div>
            <h3 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200">
              {caseStudy.mvpScope.title}
            </h3>
            <ul className="list-inside list-disc space-y-1 text-zinc-600 dark:text-zinc-400">
              {caseStudy.mvpScope.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-500">
              <strong>Out of scope for MVP:</strong> {caseStudy.mvpScope.outOfScope}
            </p>
          </div>

          {/* Validation timeline */}
          <div>
            <h3 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200">
              {caseStudy.validationTimeline.title}
            </h3>
            <Table headers={["Week", "Actions"]}>
              {caseStudy.validationTimeline.weeks.map(({ week, actions }) => (
                <TableRow key={week}>
                  <TableCell className="w-24 font-medium text-zinc-800 dark:text-zinc-200 align-top">
                    {week}
                  </TableCell>
                  <TableCell className="align-top">{actions}</TableCell>
                </TableRow>
              ))}
            </Table>
          </div>

          {/* Decision point */}
          <div className="rounded-xl border-2 border-violet-200 bg-violet-50/80 p-4 dark:border-violet-800 dark:bg-violet-950/30">
            <h3 className="font-semibold text-violet-900 dark:text-violet-100">
              {caseStudy.decisionPoint.title}
            </h3>
            <p className="mt-2 text-sm text-violet-800 dark:text-violet-200">
              <strong>Go:</strong> {caseStudy.decisionPoint.go}
            </p>
            <p className="mt-2 text-sm text-violet-800 dark:text-violet-200">
              <strong>Pivot:</strong> {caseStudy.decisionPoint.pivot}
            </p>
          </div>
        </div>
      </Section>

      {/* Quick Path */}
      <Section id="quick-path" title="Quick Path" subtitle="2–4 week sequence." accent="violet">
        <ul className="space-y-3 text-zinc-700 dark:text-zinc-300">
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
              1
            </span>
            <span>Start with Landing page (#1) + Interviews (#3).</span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
              2
            </span>
            <span>Add Pre-sale (#2) or Mock checkout (#9) for payment proof.</span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
              3
            </span>
            <span>Layer Content (#4) and Ads (#5) to scale traffic.</span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
              4
            </span>
            <span>Use #6 and #8 for quick market confirmation.</span>
          </li>
        </ul>
        <p className="mt-4 rounded-xl border border-violet-200 bg-violet-50/80 p-4 text-sm text-violet-900 dark:border-violet-800 dark:bg-violet-950/30 dark:text-violet-100">
          Strong signals (e.g. 100+ waitlist + 10+ pre-payments) → build MVP. Otherwise tweak and re-test.
        </p>
      </Section>
    </div>
  );
}
