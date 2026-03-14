import { SectionLayout } from "@/components/SectionLayout";
import { Table, TableRow, TableCell } from "@/components/Table";
import {
  bibleAppMvpIdeas,
  recommendedMvpPath,
} from "@/lib/data";

export default function BibleMvpPage() {
  return (
    <SectionLayout
      title="Bible App MVP Brainstorm"
      description="Differentiated MVP ideas and a lean 4–8 week path—validate first, then build."
    >
      <div className="space-y-10">
        <section>
          <h2 className="mb-2 text-lg font-semibold text-zinc-800 dark:text-zinc-200">
            Hypothesis first
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            Pick one primary hypothesis, e.g.: “Busy Christians in the US will engage more with
            5-minute daily guided devotionals tied to habit streaks + simple reminders.”
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-zinc-800 dark:text-zinc-200">
            MVP ideas (by effort)
          </h2>
          <Table
            headers={[
              "MVP idea",
              "Core problem",
              "Key features",
              "Validation",
              "Tech stack",
              "Why it could work",
              "Effort",
            ]}
          >
            {bibleAppMvpIdeas.map((m) => (
              <TableRow key={m.idea}>
                <TableCell className="font-medium text-zinc-800 dark:text-zinc-200 align-top w-52">
                  {m.idea}
                </TableCell>
                <TableCell className="align-top max-w-[180px]">{m.coreProblem}</TableCell>
                <TableCell className="align-top max-w-[200px] text-zinc-600 dark:text-zinc-400">
                  {m.keyFeatures}
                </TableCell>
                <TableCell className="align-top max-w-[180px]">{m.validationTechnique}</TableCell>
                <TableCell className="align-top max-w-[160px]">{m.techStack}</TableCell>
                <TableCell className="align-top max-w-[200px]">{m.whyItCouldWork}</TableCell>
                <TableCell className="align-top whitespace-nowrap">{m.effortLevel}</TableCell>
              </TableRow>
            ))}
          </Table>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-zinc-800 dark:text-zinc-200">
            Recommended MVP path (4–8 weeks)
          </h2>
          <div className="space-y-6">
            {[
              recommendedMvpPath.validate,
              recommendedMvpPath.build,
              recommendedMvpPath.launch,
              recommendedMvpPath.iterate,
            ].map((block) => (
              <div
                key={block.title}
                className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/50"
              >
                <h3 className="font-semibold text-zinc-800 dark:text-zinc-200">{block.title}</h3>
                <ul className="mt-2 list-inside list-disc space-y-1 text-zinc-600 dark:text-zinc-400">
                  {block.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </SectionLayout>
  );
}
