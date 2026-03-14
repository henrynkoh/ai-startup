import { SectionLayout } from "@/components/SectionLayout";
import { Table, TableRow, TableCell } from "@/components/Table";
import {
  leanStartupPrinciples,
  buildMeasureLearn,
} from "@/lib/data";

export default function LeanStartupPage() {
  return (
    <SectionLayout
      title="Lean Startup Principles"
      description="Eric Ries’ methodology: minimize waste, learn fast, and validate before scaling."
    >
      <div className="space-y-10">
        <p className="text-zinc-600 dark:text-zinc-400">
          The Lean Startup applies lean manufacturing principles to entrepreneurship. Goal: build
          sustainable businesses faster by minimizing wasted effort on features or products nobody
          wants.
        </p>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-zinc-800 dark:text-zinc-200">
            The 5 core principles
          </h2>
          <Table headers={["Principle", "Description", "Why it matters"]}>
            {leanStartupPrinciples.map((p) => (
              <TableRow key={p.principle}>
                <TableCell className="font-medium text-zinc-800 dark:text-zinc-200 align-top w-52">
                  {p.principle}
                </TableCell>
                <TableCell className="align-top">{p.description}</TableCell>
                <TableCell className="align-top text-zinc-600 dark:text-zinc-400">
                  {p.why}
                </TableCell>
              </TableRow>
            ))}
          </Table>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-zinc-800 dark:text-zinc-200">
            Build–Measure–Learn loop
          </h2>
          <Table headers={["Phase", "Content"]}>
            {buildMeasureLearn.map((item) => (
              <TableRow key={item.phase}>
                <TableCell className="font-medium text-zinc-800 dark:text-zinc-200 w-28 align-top">
                  {item.phase}
                </TableCell>
                <TableCell className="align-top">{item.content}</TableCell>
              </TableRow>
            ))}
          </Table>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">
            The loop repeats rapidly → reduce waste → find product–market fit faster. Landing pages,
            pre-sales, interviews, and concierge MVPs are classic Lean Startup tools that support
            “build demand first.”
          </p>
        </section>

        <section className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-5 dark:border-zinc-800 dark:bg-zinc-900/30">
          <h3 className="mb-3 font-semibold text-zinc-800 dark:text-zinc-200">Practical tips</h3>
          <ul className="list-inside list-disc space-y-1 text-zinc-700 dark:text-zinc-300">
            <li>Start with one clear hypothesis (e.g., “Busy parents will pay $9/mo for a 5-min daily Bible study app”).</li>
            <li>Build the smallest MVP to test it (e.g., waitlist + mock checkout).</li>
            <li>Run the loop weekly if possible.</li>
            <li>Use Carrd, Gumroad, Typeform, Google Analytics, Hotjar for fast experiments.</li>
            <li>Track one key actionable metric per loop (e.g., % of signups who pre-pay).</li>
          </ul>
        </section>
      </div>
    </SectionLayout>
  );
}
