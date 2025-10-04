"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { expenses as allExpenses, expenseCategories } from "@/lib/data";
import { useMemo } from "react";
import { convertCurrency } from "@/lib/currency";

export function ExpensesChart() {
    const data = useMemo(() => {
        const categoryTotals: Record<string, number> = {};
        
        allExpenses.forEach(expense => {
            if (!categoryTotals[expense.category]) {
                categoryTotals[expense.category] = 0;
            }
            const amountInBase = expense.baseCurrencyAmount ?? convertCurrency(expense.amount, expense.currency, 'USD');
            categoryTotals[expense.category] += amountInBase;
        });

        return expenseCategories.map(category => ({
            name: category,
            total: categoryTotals[category] || 0,
        })).sort((a, b) => b.total - a.total);
    }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending Overview</CardTitle>
        <CardDescription>Total expenses by category for the current year.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data}>
            <XAxis
              dataKey="name"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value: number) => `$${value}`}
            />
            <Tooltip
                cursor={{fill: 'hsl(var(--muted))'}}
                contentStyle={{backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))'}}
            />
            <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
