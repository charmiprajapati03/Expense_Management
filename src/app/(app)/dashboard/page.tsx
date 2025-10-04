"use client";

import { PageHeader } from "@/components/page-header";
import { useAuth } from "@/hooks/use-auth";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { ExpensesChart } from "@/components/dashboard/expenses-chart";
import { RecentExpenses } from "@/components/dashboard/recent-expenses";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome, ${user?.name.split(" ")[0] || 'User'}!`}
        description="Here's a summary of your team's expense activity."
      />
      <StatsCards />
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <ExpensesChart />
        </div>
        <div className="lg:col-span-2">
          <RecentExpenses />
        </div>
      </div>
    </div>
  );
}
