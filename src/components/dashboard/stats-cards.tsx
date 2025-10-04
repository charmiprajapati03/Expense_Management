"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { expenses as allExpenses, users as allUsers } from "@/lib/data";
import { DollarSign, CheckCircle, XCircle, Clock, Users } from "lucide-react";
import { useMemo } from "react";
import { convertCurrency } from "@/lib/currency";

export function StatsCards() {
  const { user } = useAuth();

  const stats = useMemo(() => {
    if (!user) return { total: 0, pending: 0, rejected: 0, members: 0 };

    const teamUserIds = user.role === 'Manager' ? allUsers.filter(u => u.teamId === user.teamId).map(u => u.id) : [];

    const relevantExpenses = user.role === 'Admin'
      ? allExpenses
      : user.role === 'Manager'
        ? allExpenses.filter(e => teamUserIds.includes(e.userId))
        : allExpenses.filter(e => e.userId === user.id);

    const total = relevantExpenses.reduce((acc, expense) => {
        const amountInBase = expense.baseCurrencyAmount ?? convertCurrency(expense.amount, expense.currency, 'USD');
        return acc + amountInBase;
    }, 0);
    const pending = relevantExpenses.filter(e => e.status === 'Pending').length;
    const rejected = relevantExpenses.filter(e => e.status === 'Rejected').length;
    
    let members = 0;
    if (user.role === 'Admin') members = allUsers.length;
    if (user.role === 'Manager') members = teamUserIds.length;

    return { total, pending, rejected, members };
  }, [user]);

  const cardData = [
    { title: "Total Expenses (YTD)", value: `$${stats.total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, icon: DollarSign, change: "+20.1% from last month" },
    { title: "Pending Approval", value: stats.pending, icon: Clock, change: "+5 this week" },
    { title: "Rejected Expenses", value: stats.rejected, icon: XCircle, change: "-2 from last week" },
    ...(user.role !== 'Employee' ? [{ title: "Team Members", value: stats.members, icon: Users, change: "in your team" }] : []),
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cardData.map((card, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
            <card.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
            <p className="text-xs text-muted-foreground">{card.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
