Finance Dashboard UI
A clean, interactive, and responsive financial management interface built with React, Redux Toolkit, and Tailwind CSS. This project demonstrates frontend proficiency in state management, data visualization, and role-based UI logic.

🚀 Live Demo
finance-dashboard-zorvyn-beta.vercel.app

🛠️ Tech Stack
Frontend: React (Vite)

State Management: Redux Toolkit (Slices & Selectors)

Styling: Tailwind CSS (Utility-first CSS)

Charts: Recharts (SVG-based responsive charts)

Routing: React Router DOM v6

✨ Key Features
1. Executive Dashboard
Summary Cards: Real-time calculation of Total Balance, Income, and Expenses.

Trend Analysis: A Bar Chart visualizing Income vs. Expenses grouped by date.

Distribution: A Pie Chart showing the ratio of total income to total expenses.

2. Advanced Transaction Management
Search & Filter: Live search by category and filtering by transaction type (Income/Expense).

Sorting: Toggle between sorting by Date (newest first) or Amount (highest first).

CRUD Operations: (Admin Only) Full capability to add, edit, and delete transactions.

3. Simulated Role-Based Access Control (RBAC)
User Role: Read-only access to the dashboard, ledger, and insights.

Admin Role: Unlocks "Add Transaction," "Edit," and "Delete" buttons.

Role Switcher: A global toggle located in the Transactions and Dashboard views to demonstrate UI state changes.

4. Analytical Insights
Automated detection of the Highest Spending Category.

Identification of the Largest Single Expense (including date and category).

Dynamic count of total transaction records.

🏗️ Project Structure
Plaintext
src/
├── components/        # UI Components (Home, Dashboard, List, Insights)
├── redux/
│   ├── store.js       # Centralized Redux store
│   └── slices/        # Transaction logic and selectors
├── App.jsx            # Routing configuration
└── main.jsx           # Entry point
🧠 Technical Approach
State Management
Instead of simple useState, I utilized Redux Toolkit to handle the global application state.

Selectors: I implemented a memoized-style selector selectFilterAndSortedTransactions to handle complex filtering and sorting logic outside of the component. This keeps the UI lean and ensures data processing happens consistently across the app.

Scalability: The store structure is modular, allowing for easy integration of a real Backend API in the future.

Responsive Design
The UI was built with a "Mobile-First" approach using Tailwind's grid and flexbox utilities. The dashboard cards stack on small screens, and the charts adjust their width to fit the container.

🚦 Getting Started
Clone the repository:

Bash
git clone https://github.com/Prajwal2246/finance-dashboard-zorvyn.git
Install dependencies:

Bash
npm install
Run the development server:

Bash
npm run dev
