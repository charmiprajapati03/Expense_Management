<<<<<<< HEAD
<<<<<<< HEAD
## ExpenseEase - Smart Expense Management System
**Team Name – दृष्टिCode (DrishtiCode)**

**Team Members (4):**
Charmi Prajapati – charmiprajapati1907@gmail.com
Sahil Panchal – sahilpanchal1818@gmail.com
Parth Dhameliya – parthdhameliya9204@gmail.com
Khushi Ashara – khushiashara2706@gmail.com

## 🎯 Objective
Design and implement a smart, automated Expense Management System that helps organizations streamline employee expense submissions, approvals, and reimbursements.
The goal is to eliminate manual errors, save time, and enhance transparency through role-based approvals and automated workflows.

## 👥 User Roles & Permissions
Role	Permissions
Employee	Can submit expense claims with details and receipts. Can view their expense history and approval status.
Manager	Can review, approve, or reject expenses submitted by team members. Can add comments or escalate approvals.
Admin	Has full control — manages users, sets approval rules, defines company info, and overrides approvals.

## 🧩 Core Features
🧾 Expense Submission (Employee)
Employees can create expense requests with:
Amount, Category, Date, Description, Receipt Upload
Supports multi-currency entries (auto-converted to company’s base currency).
Employees can track their submitted expenses and their approval status.

## 🔁 Approval Workflow (Manager/Admin)
Multi-level approval chain — expenses pass from Manager → Finance → Director (as configured).
Each approver can approve/reject with comments.
Admin defines sequence of approvals and conditional rules (like 60% approval or CFO confirmation).

## ⚙️ Conditional Approval Rules
Percentage Rule: Expense approved if a certain % of approvers approve (e.g., 60%).
Specific Approver Rule: Auto-approved if a specific person (e.g., CFO) approves.
Hybrid Rule: Combines both — allows flexible control over approval logic.

## 🧠 OCR Receipt Processing
Employees can upload receipt images.
System uses OCR (Optical Character Recognition) to automatically extract:
Amount, Date, Vendor Name, and Expense Type.
Auto-fills expense forms for faster, accurate submission.

## 💱 Currency Management
Automatically fetches country currencies using:
https://restcountries.com/v3.1/all?fields=name,currencies

Converts amounts using live exchange rates from:
https://api.exchangerate-api.com/v4/latest/{BASE_CURRENCY}

## 🔒 Authentication & Access Control
Secure login and registration system.
Auto-create Company and Admin during first signup.
Role-based permissions ensure secure access to features.

## 🛠️ Technology Stack
Frontend:	React.js, HTML, CSS, JavaScript
Backend: Node.js & ExpressJS
Database:	MySQL
OCR Engine:	Tesseract.js or Google Vision API
APIs Used:	REST Countries API, Exchange Rate API

## 📊 Database Overview
**Key tables:**
companies – company info & base currency
users – employee, manager, admin details
expenses – submitted expense records
approval_workflow – multi-step approval setup
expense_approvals – tracks decisions by approvers
ocr_data – OCR results from uploaded receipts

## 🔔 Notification System (optional enhancement)
Alerts users when their expense is approved or rejected.
Shows pending approvals for managers.
Bell icon displays unread notifications.

## 🌟 Outcome
ExpenseEase simplifies company reimbursement management by combining automation, approval transparency, and OCR-powered efficiency — making expense tracking faster, smarter, and more reliable.
=======
# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.
>>>>>>> 319bc36 (Initial commit for Expense Management project)
=======
# Expense_Management
>>>>>>> a8f8669 (Initial commit)
