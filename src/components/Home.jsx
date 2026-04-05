import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Home() {
  const mode = useSelector((state) => state.transactions.mode);

  const cardClass =
    mode === "light"
      ? "bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
      : "bg-gray-800  p-6 rounded-lg border border-gray-700 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full";
  const iconWrapperClass =
    "w-12 h-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-4";
  const titleClass = "text-lg font-semibold text-gray-900 mb-2";
  const descClass = "text-sm text-gray-600 mb-6 flex-grow";
  const btnClass =
    "inline-flex justify-center items-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full transition-colors";

  return (
    <div className="max-w-6xl mx-auto py-8">
      {/* Header Section */}
      <div className="mb-10 text-center sm:text-left">
        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl tracking-tight">
          Internal Financial Portal
        </h2>
        <p className="mt-2 text-md text-gray-600 max-w-2xl">
          Welcome to the centralized hub for company financial management.
          Select a module below to view metrics, manage ledgers, or analyze
          organizational spending.
        </p>
      </div>

      {/* Feature Navigation Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Dashboard Card */}
        <div className={cardClass}>
          <div className={iconWrapperClass}>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
              />
            </svg>
          </div>
          <h3 className={titleClass}>Executive Dashboard</h3>
          <p className={descClass}>
            View top-level financial metrics, net balance, and real-time cash
            flow distribution ratios.
          </p>
          <Link to="/dashboard" className={btnClass}>
            Open Dashboard
          </Link>
        </div>

        {/* Transactions Card */}
        <div className={cardClass}>
          <div className={iconWrapperClass}>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
              />
            </svg>
          </div>
          <h3 className={titleClass}>Transaction Ledger</h3>
          <p className={descClass}>
            Access the comprehensive list of company incomes and expenses.
            Search, filter, and modify records.
          </p>
          <Link to="/transactions" className={btnClass}>
            Manage Transactions
          </Link>
        </div>

        {/* Insights Card */}
        <div className={cardClass}>
          <div className={iconWrapperClass}>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
              />
            </svg>
          </div>
          <h3 className={titleClass}>Analytical Insights</h3>
          <p className={descClass}>
            Review historical trends, categorized spending reports, and detailed
            financial analysis.
          </p>
          <Link to="/insights" className={btnClass}>
            View Insights
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
