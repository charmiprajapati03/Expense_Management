"use client";

import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Check, X } from "lucide-react";
import type { Expense, ExpenseStatus } from "@/lib/types";
import { users as allUsers } from "@/lib/data";
import { useAuth } from "@/hooks/use-auth";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { convertCurrency } from "@/lib/currency";

const statusStyles: Record<ExpenseStatus, string> = {
  Pending: "bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900/50 dark:text-yellow-300 dark:border-yellow-700",
  Approved: "bg-green-100 text-green-800 border-green-300 dark:bg-green-900/50 dark:text-green-300 dark:border-green-700",
  Rejected: "bg-red-100 text-red-800 border-red-300 dark:bg-red-900/50 dark:text-red-300 dark:border-red-700",
};

interface ExpenseTableProps {
    expenses: Expense[];
    setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>;
}

export function ExpenseTable({ expenses, setExpenses }: ExpenseTableProps) {
  const { user, hasRole } = useAuth();

  const handleStatusChange = (expenseId: string, status: ExpenseStatus) => {
    setExpenses(prev =>
      prev.map(exp =>
        exp.id === expenseId ? { ...exp, status, approverId: user?.id } : exp
      )
    );
  };
  
  const getUserById = (userId: string) => allUsers.find(u => u.id === userId);

  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Employee</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Description</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead className="text-center">Status</TableHead>
            {hasRole(["Manager", "Admin"]) && (
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {expenses.map((expense) => {
            const expenseUser = getUserById(expense.userId);
            const amountInBase = expense.baseCurrencyAmount ?? convertCurrency(expense.amount, expense.currency, "USD");
            return (
              <TableRow key={expense.id}>
                <TableCell>
                  <div className="font-medium">{expenseUser?.name || 'Unknown'}</div>
                  <div className="text-sm text-muted-foreground">{expenseUser?.email}</div>
                </TableCell>
                <TableCell>{format(new Date(expense.date), "MMM d, yyyy")}</TableCell>
                <TableCell>{expense.category}</TableCell>
                <TableCell className="max-w-[250px] truncate">{expense.description}</TableCell>
                <TableCell className="text-right">
                    <div className="font-medium">${amountInBase.toFixed(2)}</div>
                    <div className="text-sm text-muted-foreground">{expense.currency !== 'USD' && `${expense.amount.toFixed(2)} ${expense.currency}`}</div>
                </TableCell>
                <TableCell className="text-center">
                  <Badge variant="outline" className={cn("border", statusStyles[expense.status])}>
                    {expense.status}
                  </Badge>
                </TableCell>
                {hasRole(["Manager", "Admin"]) && (
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleStatusChange(expense.id, 'Approved')}>
                            <Check className="mr-2 h-4 w-4" /> Approve
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange(expense.id, 'Rejected')}>
                            <X className="mr-2 h-4 w-4" /> Reject
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                )}
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  );
}
