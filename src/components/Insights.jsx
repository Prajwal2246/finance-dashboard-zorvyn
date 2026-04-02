import React from "react";
import { useSelector } from "react-redux";

function Insights() {
  const allTransaction = useSelector(
    (state) => state.transactions.allTransaction || [],
  );

  /* calculations */
  const expenses = allTransaction.filter(
    (transaction) => transaction.type === "expense",
  );
  //1.calculate the highest spending category
  const categoryTotal = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const highestCategory =
    Object.keys(categoryTotal).length > 0
      ? Object.keys(categoryTotal).reduce((a, b) =>
          categoryTotal[a] > categoryTotal[b] ? a : b,
        )
      : "None";

  const largestExpense =
    expenses.length > 0
      ? expenses.reduce(
          (acc, curr) => (curr.amount > acc.amount ? curr : acc),
          expenses[0],
        )
      : null;
  console.log(allTransaction);
  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow rounded-lg border border-gray-200 font-sans text-gray-900 mt-8">
      <div className="mb-8 pb-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">
          Analytical Insight
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Autoated analysis of your transactions.
        </p>
      </div>
      {allTransaction.length === 0 ? (
        <p>No data available to generate the insights. Add some transactions</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="text-xs font-semibold text-blue-800 uppercase tracking-wider mb-1">
              Highest Spending Category
            </h3>
            <p className="text-lg font-bold text-blue-900 capitalize">
              {highestCategory}
            </p>
          </div>
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg lg:col-span-2">
            <h3 className="text-xs font-semibold text-red-800 uppercase tracking-wider mb-1">
              Largest Single Expense
            </h3>
            <p className="text-lg font-bold text-red-900">
              {largestExpense
                ? `${largestExpense.category} on ${largestExpense.date} ($${largestExpense.amount})`
                : "N/A"}
            </p>
          </div>
          <div className="p-4 bg-orange-50 border border-green-200 rounded-lg">
            <h3 className="text-xs font-semibold text-orange-800 uppercase tracking-wider mb-1">
              Total Transactions
            </h3>
            <p className="text-lg font-bold text-orange-900">
              {allTransaction.length} Records
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Insights;
