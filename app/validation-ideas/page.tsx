import { SectionLayout } from "@/components/SectionLayout";
import { Table, TableRow, TableCell } from "@/components/Table";
import { bibleValidationIdeas } from "@/lib/data";

export default function ValidationIdeasPage() {
  return (
    <SectionLayout
      title="Top 10 Demand Validation Ideas (Bible App)"
      description="Pre-build validation tactics for faith-based / devotional apps, ranked by effort and signal strength."
    >
      <div className="space-y-6">
        <Table
          headers={[
            "Rank",
            "Validation idea",
            "Description",
            "Execution steps",
            "Success benchmarks",
            "Effort / cost",
            "Faith-specific tips",
          ]}
        >
          {bibleValidationIdeas.map((row) => (
            <TableRow key={row.rank}>
              <TableCell className="font-medium text-zinc-800 dark:text-zinc-200 w-12">
                {row.rank}
              </TableCell>
              <TableCell className="font-medium text-zinc-800 dark:text-zinc-200 align-top max-w-[200px]">
                {row.validationIdea}
              </TableCell>
              <TableCell className="align-top max-w-[220px]">{row.description}</TableCell>
              <TableCell className="align-top max-w-[220px] text-zinc-600 dark:text-zinc-400">
                {row.executionSteps}
              </TableCell>
              <TableCell className="align-top max-w-[180px]">{row.successBenchmarks}</TableCell>
              <TableCell className="align-top whitespace-nowrap">{row.effortCost}</TableCell>
              <TableCell className="align-top max-w-[200px] text-zinc-600 dark:text-zinc-400">
                {row.faithSpecificTips}
              </TableCell>
            </TableRow>
          ))}
        </Table>

        <section className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-5 dark:border-zinc-800 dark:bg-zinc-900/30">
          <h3 className="mb-3 font-semibold text-zinc-800 dark:text-zinc-200">
            Quick recommended sequence (2–4 weeks)
          </h3>
          <ul className="list-inside list-disc space-y-1 text-zinc-700 dark:text-zinc-300">
            <li>Start with #1 (Landing page) + #3 (Interviews) — foundation.</li>
            <li>Add #2 (Pre-sale) or #9 (Mock checkout) for payment proof.</li>
            <li>Layer #4 (Content) and #5 (Ads) to scale traffic.</li>
            <li>Use #6 and #8 for quick market confirmation.</li>
          </ul>
          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
            If you hit strong signals (e.g., 100+ waitlist + 10+ pre-payments + consistent pain
            feedback), green light to build MVP. Otherwise, tweak angle and re-test.
          </p>
        </section>
      </div>
    </SectionLayout>
  );
}
