import { SectionLayout } from "@/components/SectionLayout";
import { Table, TableRow, TableCell } from "@/components/Table";
import { reelSummary } from "@/lib/data";

export default function ReelSummaryPage() {
  return (
    <SectionLayout
      title="Instagram Reel Summary"
      description="Essential messages and key steps from the Buildercult reel (sell an app in 26 days by starting with distribution)."
    >
      <div className="space-y-6">
        <Table headers={["Aspect", "Details"]}>
          {reelSummary.map((row) => (
            <TableRow key={row.aspect}>
              <TableCell className="font-medium text-zinc-800 dark:text-zinc-200 w-48 shrink-0">
                {row.aspect}
              </TableCell>
              <TableCell>{row.details}</TableCell>
            </TableRow>
          ))}
        </Table>
        <p className="text-zinc-600 dark:text-zinc-400">
          This approach emphasizes demand validation before development to minimize risk and maximize
          sellability or success in indie hacking / SaaS / app building.
        </p>
      </div>
    </SectionLayout>
  );
}
