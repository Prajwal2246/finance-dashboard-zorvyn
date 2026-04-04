import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setRole } from "../redux/slices/transactionsSlice";
import {
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
  PieChart,
  Pie,
} from "recharts";

function Dashboard() {
  const dispatch = useDispatch();

  const storeval = useSelector(
    (state) => state.transactions.allTransaction || [],
  );
  console.log(storeval);
  const activeRole = useSelector(
    (state) => state.transactions.activeRole || "user",
  );

  const totalIncome = storeval
    .filter((transaction) => transaction.type === "income")
    .reduce((acc, val) => acc + val.amount, 0);

  const totalExpense = storeval
    .filter((transaction) => transaction.type === "expense")
    .reduce((acc, val) => acc + val.amount, 0);

  const totalBalance = totalIncome - totalExpense;

  // const calculations for timebased visualization
  // grouping income,expense vs date
  const barData = storeval.reduce((acc, curr) => {
    if (!acc[curr.date]) {
      acc[curr.date] = { date: curr.date, income: 0, expense: 0 };
    }
    acc[curr.date][curr.type] += curr.amount;
    return acc;
  }, {});
  const groupedData = Object.values(barData)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map((item) => ({
      ...item,
      shortDate: new Date(item.date).toLocaleDateString("en-IN", {
        month: "short",
        day: "numeric",
      }),
    }));

  const pieData = [
    { name: "Income", value: totalIncome, fill: "#22c55e" },
    { name: "Expense", value: totalExpense, fill: "#ef4444" },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow rounded-lg border border-gray-200 font-sans text-gray-900 mt-8">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 pb-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">
          Financial Dashboard
        </h2>

        <div className="mt-4 sm:mt-0 flex items-center">
          <label className="mr-3 text-sm font-medium text-gray-700">
            View As:
          </label>
          <select
            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2 bg-gray-50"
            value={activeRole}
            onChange={(e) => dispatch(setRole(e.target.value))}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total Balance Card */}
        <div className="p-6 bg-gray-50 border border-gray-300 rounded-lg">
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
            Total Balance
          </h3>
          <p
            className={`text-3xl font-bold mt-2 ${totalBalance >= 0 ? "text-gray-900" : "text-red-600"}`}
          >
            $
            {totalBalance.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
        </div>

        {/* Income Card */}
        <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
          <h3 className="text-sm font-medium text-green-800 uppercase tracking-wider">
            Total Income
          </h3>
          <p className="text-3xl font-bold mt-2 text-green-700">
            +$
            {totalIncome.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
        </div>

        {/* Expense Card */}
        <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
          <h3 className="text-sm font-medium text-red-800 uppercase tracking-wider">
            Total Expense
          </h3>
          <p className="text-3xl font-bold mt-2 text-red-700">
            -$
            {totalExpense.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
        </div>
      </div>

      {/* Time based Visualization Component */}
      <div className="flex flex-col lg:flex-row justify-between">
        <div>
          <h3 className="font-bold text-2xl text-gray-500  mb-12 tracking-wider">
            Date vs Income/Expense
          </h3>
          <BarChart
            width={500}
            height={400}
            data={groupedData}
            barCategoryGap="10%"
            barGap={4}
          >
            <XAxis dataKey="shortDate" type="category" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="income" fill="#22c55e" />
            <Bar dataKey="expense" fill="#ef4444" />
          </BarChart>
        </div>

        <div>
          <h3 className=" pt-12 font-bold text-2xl text-gray-500   tracking-wider">
            Income vs Expense
          </h3>
          <PieChart width={500} height={400} responsive>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              label
            />
            <Tooltip />
            <Legend />
          </PieChart>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
