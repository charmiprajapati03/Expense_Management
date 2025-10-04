"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { expenses as allExpenses, users as allUsers } from "@/lib/data";
import { useMemo } from "react";
import { convertCurrency } from "@/lib/currency";

export function RecentExpenses() {
  const recentExpenses = useMemo(() => {
    return allExpenses
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
  }, []);

  const getUserById = (userId: string) => allUsers.find(u => u.id === userId);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Expenses</CardTitle>
        <CardDescription>The latest 5 expenses across the company.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {recentExpenses.map((expense) => {
            const user = getUserById(expense.userId);
            const amountInBase = expense.baseCurrencyAmount ?? convertCurrency(expense.amount, expense.currency, 'USD');
            return (
              <div key={expense.id} className="flex items-center">
                {user && (
                    <Avatar className="h-9 w-9">
                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                )}
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">{user?.name || 'Unknown User'}</p>
                  <p className="text-sm text-muted-foreground">{expense.description}</p>
                </div>
                <div className="ml-auto font-medium text-right">
                    <p>+${amountInBase.toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground">{expense.currency !== 'USD' ? `${expense.amount.toFixed(2)} ${expense.currency}` : ''}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
