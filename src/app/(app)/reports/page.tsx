import { PageHeader } from "@/components/page-header";
import { ReportsView } from "@/components/reports/reports-view";

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        title="Reports & Analytics"
        description="Visualize spending patterns and gain insights into your team's expenses."
      />
      <ReportsView />
    </>
  );
}
