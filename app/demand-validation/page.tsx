import { SectionLayout } from "@/components/SectionLayout";
import { Table, TableRow, TableCell } from "@/components/Table";
import {
  demandValidationTechniques,
  quickValidationFramework,
} from "@/lib/data";

export default function DemandValidationPage() {
  return (
    <SectionLayout
      title="Demand Validation Techniques"
      description="Confirm real market interest and willingness to pay before investing time and money in building."
    >
      <div className="space-y-10">
        <section>
          <h2 className="mb-3 text-xl font-semibold text-zinc-800 dark:text-zinc-200">
            Why demand validation matters
          </h2>
          <ul className="list-inside list-disc space-y-1 text-zinc-600 dark:text-zinc-400">
            <li>Most startup ideas fail because there’s no real demand, not bad execution.</li>
            <li>It saves months of development time and money.</li>
            <li>Strong validation (pre-sales, high signups) makes your idea more credible for selling, raising funds, or pivoting.</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-zinc-800 dark:text-zinc-200">
            Key techniques (quickest → more involved)
          </h2>
          <Table
            headers={[
              "Technique",
              "Description",
              "How to execute",
              "Validation signals",
              "Effort / cost",
              "Best for",
              "Examples",
            ]}
          >
            {demandValidationTechniques.map((t) => (
              <TableRow key={t.technique}>
                <TableCell className="font-medium text-zinc-800 dark:text-zinc-200 align-top">
                  {t.technique}
                </TableCell>
                <TableCell className="align-top max-w-xs">{t.description}</TableCell>
                <TableCell className="align-top max-w-xs text-zinc-600 dark:text-zinc-400">
                  {t.howToExecute}
                </TableCell>
                <TableCell className="align-top max-w-xs">{t.validationSignals}</TableCell>
                <TableCell className="align-top whitespace-nowrap">{t.effortCost}</TableCell>
                <TableCell className="align-top">{t.bestFor}</TableCell>
                <TableCell className="align-top max-w-xs text-zinc-600 dark:text-zinc-400">
                  {t.examples}
                </TableCell>
              </TableRow>
            ))}
          </Table>
        </section>

        <section className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-5 dark:border-zinc-800 dark:bg-zinc-900/30">
          <h3 className="mb-3 font-semibold text-zinc-800 dark:text-zinc-200">
            {quickValidationFramework.title}
          </h3>
          <ul className="list-inside list-decimal space-y-2 text-zinc-700 dark:text-zinc-300">
            {quickValidationFramework.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
            {quickValidationFramework.note}
          </p>
        </section>
      </div>
    </SectionLayout>
  );
}
