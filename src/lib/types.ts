export type Role = "Admin" | "Manager" | "Employee";

export type ExpenseStatus = "Pending" | "Approved" | "Rejected";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl: string;
  teamId?: string;
  companyId: string;
};

export type Company = {
  id: string;
  name: string;
  baseCurrency: "USD" | "EUR" | "GBP" | "JPY";
};

export type Expense = {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  baseCurrencyAmount?: number;
  category: string;
  description: string;
  date: string; // ISO 8601 format
  status: ExpenseStatus;
  receiptUrl?: string;
  approverId?: string;
};

export type Team = {
  id: string;
  name: string;
  managerId: string;
  companyId: string;
};
