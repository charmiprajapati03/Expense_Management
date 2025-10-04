"use client"

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { ExpenseTable } from "@/components/expenses/expense-table";
import { SubmitExpenseDialog } from "@/components/expenses/submit-expense-dialog";
import { expenses as allExpenses } from "@/lib/data";
import { useState } from "react";
import type { Expense } from "@/lib/types";


export default function ExpensesPage() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [expenses, setExpenses] = useState<Expense[]>(allExpenses);

    const handleAddExpense = (newExpense: Omit<Expense, 'id' | 'status' | 'userId'>) => {
        const expenseToAdd: Expense = {
            ...newExpense,
            id: `exp_${Date.now()}`,
            status: 'Pending',
            userId: 'user_3', // Mock current user
        };
        setExpenses(prev => [expenseToAdd, ...prev]);
    }

    return (
        <>
            <PageHeader
                title="Expenses"
                description="Manage and track all your expense submissions."
                actions={
                    <Button onClick={() => setIsDialogOpen(true)}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Submit Expense
                    </Button>
                }
            />
            <ExpenseTable expenses={expenses} setExpenses={setExpenses} />
            <SubmitExpenseDialog 
                isOpen={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onExpenseAdd={handleAddExpense}
            />
        </>
    );
}
