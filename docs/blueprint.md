# **App Name**: ExpenseFlow

## Core Features:

- User Authentication and Roles: Secure authentication system with role-based access control (Admin, Manager, Employee). Upon signup, a new Company will be created if one does not exist (in the environment selected country's currency will get set automatically).
- Expense Submission: Employees can submit expense claims with details such as amount, category, description, and date. Amounts can be entered in the company's currency or another currency.
- Approval Workflow: Multi-level approval workflow where expenses are routed to managers and then finance/directors based on pre-defined rules. Supports conditional approval flows, such as percentage-based or specific approver rules.
- Expense Management Dashboard: Managers and Admins can view and manage pending expense approvals. Managers can approve/reject expenses and escalate them as needed.
- Reporting and Analytics: Generate reports on expense data, providing insights into spending patterns. Reports can be filtered by date, category, employee, and department.
- Currency Conversion: Automatically convert expenses submitted in different currencies to the company's base currency using the exchange rate API to handle conversions. Provides the latest exchange rates based on the {BASE_CURRENCY}.
- Receipt OCR: Use OCR (Optical Character Recognition) to automatically extract data from uploaded receipt images, filling in expense details, and name of restaurant as tool.

## Style Guidelines:

- Primary color: Soft blue (#77B5FE) to evoke trust and professionalism in financial management.
- Background color: Very light blue (#EAF2FF), almost white, creating a clean and airy interface.
- Accent color: Teal (#48B0A6), offering a contrasting highlight for key actions and elements.
- Body and headline font: 'Inter' sans-serif for a modern and clean look across the application.
- Use clear and professional icons from a consistent set (e.g., Material Design Icons) to represent expense categories, actions, and status.
- Maintain a clean and structured layout with consistent spacing and alignment. Utilize card-based designs for displaying expense items and reports.
- Subtle transitions and animations for user interactions, such as expense submission, approval, and status updates. Keep animations minimal and purposeful.