import React from "react";
import { useSelector } from "react-redux";

function Dashboard() {
  const storeval = useSelector((state) => state.transactions.allTransaction);

  const totalIncome = storeval
    .filter((transaction) => transaction.type === "income")
    .reduce((acc, val) => acc + val.amount, 0);

  const totalExpense = storeval
    .filter((transaction) => transaction.type === "expense")
    .reduce((acc, val) => acc + val.amount, 0);

  const totalBalance = totalIncome - totalExpense;

  return (
    <div>
      <h2>Dashboard</h2>
      {/* dropdown for admin or user */}
      <div>
        <select>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>
      {/* totalbalance,income and expense  */}
      <div>
        <p>TotalBalance:{totalBalance}</p>
        <p>Income:{totalIncome}</p>
        <p>Expense:{totalExpense}</p>
      </div>

      {/* visualization */}
    </div>
  );
}

export default Dashboard;
