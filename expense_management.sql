-- Create Database
CREATE DATABASE IF NOT EXISTS expense_management;
USE expense_management;

-- COMPANIES Table (must come first)
CREATE TABLE COMPANIES (
    company_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    country VARCHAR(100),
    currency VARCHAR(10)
);

-- USERS Table
CREATE TABLE USERS (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('Admin', 'Manager', 'Employee') NOT NULL,
    company_id INT,
    manager_id INT,
    FOREIGN KEY (company_id) REFERENCES COMPANIES(company_id),
    FOREIGN KEY (manager_id) REFERENCES USERS(user_id)
);

-- EXPENSES Table
CREATE TABLE EXPENSES (
    expense_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    company_id INT NOT NULL,
    category VARCHAR(50),
    description TEXT,
    amount DECIMAL(10,2),
    currency VARCHAR(10),
    date DATE,
    status ENUM('Pending', 'Approved', 'Rejected') DEFAULT 'Pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES USERS(user_id),
    FOREIGN KEY (company_id) REFERENCES COMPANIES(company_id)
);

-- APPROVAL_WORKFLOW Table
CREATE TABLE APPROVAL_WORKFLOW (
    workflow_id INT AUTO_INCREMENT PRIMARY KEY,
    company_id INT NOT NULL,
    step_order INT NOT NULL,
    approver_role VARCHAR(50),
    is_required BOOLEAN DEFAULT TRUE,
    rule_type ENUM('Percentage', 'Specific', 'Hybrid'),
    rule_value VARCHAR(50),
    FOREIGN KEY (company_id) REFERENCES COMPANIES(company_id)
);

-- EXPENSE_APPROVAL Table
CREATE TABLE EXPENSE_APPROVAL (
    approval_id INT AUTO_INCREMENT PRIMARY KEY,
    expense_id INT NOT NULL,
    approver_id INT NOT NULL,
    status ENUM('Approved', 'Rejected', 'Pending') DEFAULT 'Pending',
    comments TEXT,
    approved_at DATETIME,
    FOREIGN KEY (expense_id) REFERENCES EXPENSES(expense_id),
    FOREIGN KEY (approver_id) REFERENCES USERS(user_id)
);

-- OCR_Data Table
CREATE TABLE OCR_Data (
    ocr_id INT AUTO_INCREMENT PRIMARY KEY,
    expense_id INT NOT NULL,
    extracted_text TEXT,
    parsed_amount DECIMAL(10,2),
    parsed_date DATE,
    parsed_vendor VARCHAR(100),
    FOREIGN KEY (expense_id) REFERENCES EXPENSES(expense_id)
);
