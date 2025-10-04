import type { User, Company, Team, Expense } from "@/lib/types";

export const companies: Company[] = [
  { id: "comp_1", name: "Innovate Inc.", baseCurrency: "USD" },
];

export const users: User[] = [
  {
    id: "user_1",
    name: "Alex Johnson",
    email: "admin@example.com",
    role: "Admin",
    avatarUrl: "https://picsum.photos/seed/avatar1/200/200",
    companyId: "comp_1",
  },
  {
    id: "user_2",
    name: "Samantha Miller",
    email: "manager@example.com",
    role: "Manager",
    avatarUrl: "https://picsum.photos/seed/avatar2/200/200",
    companyId: "comp_1",
    teamId: "team_1",
  },
  {
    id: "user_3",
    name: "David Chen",
    email: "employee@example.com",
    role: "Employee",
    avatarUrl: "https://picsum.photos/seed/avatar3/200/200",
    companyId: "comp_1",
    teamId: "team_1",
  },
  {
    id: "user_4",
    name: "Maria Garcia",
    email: "employee2@example.com",
    role: "Employee",
    avatarUrl: "https://picsum.photos/seed/avatar4/200/200",
    companyId: "comp_1",
    teamId: "team_1",
  },
];

export const teams: Team[] = [
  { id: "team_1", name: "Engineering", managerId: "user_2", companyId: "comp_1" },
];

export const expenses: Expense[] = [
  {
    id: "exp_1",
    userId: "user_3",
    amount: 75.5,
    currency: "USD",
    category: "Travel",
    description: "Taxi from airport to hotel",
    date: "2024-05-15T14:30:00.000Z",
    status: "Approved",
    approverId: "user_2",
  },
  {
    id: "exp_2",
    userId: "user_4",
    amount: 120.0,
    currency: "EUR",
    baseCurrencyAmount: 130.80,
    category: "Software",
    description: "Annual subscription for design tool",
    date: "2024-05-18T10:00:00.000Z",
    status: "Pending",
  },
  {
    id: "exp_3",
    userId: "user_3",
    amount: 35.2,
    currency: "USD",
    category: "Meals",
    description: "Lunch meeting with client",
    date: "2024-05-20T12:45:00.000Z",
    status: "Pending",
  },
  {
    id: "exp_4",
    userId: "user_2",
    amount: 550.0,
    currency: "GBP",
    baseCurrencyAmount: 698.50,
    category: "Conference",
    description: "Ticket for Web Dev Conf 2024",
    date: "2024-04-30T09:00:00.000Z",
    status: "Approved",
    approverId: "user_1",
  },
    {
    id: "exp_5",
    userId: "user_4",
    amount: 25.0,
    currency: "USD",
    category: "Office Supplies",
    description: "New mousepad and pens",
    date: "2024-05-12T16:00:00.000Z",
    status: "Rejected",
    approverId: "user_2",
  },
];

export const expenseCategories = [
  "Travel",
  "Meals",
  "Software",
  "Office Supplies",
  "Conference",
  "Training",
  "Other",
];

export const currencies = ["USD", "INR", "EUR", "GBP", "JPY", "CAD", "AUD"];
