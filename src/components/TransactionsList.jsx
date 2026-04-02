import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addTransaction,
  deleteTransaction,
  selectFilterAndSortedTransactions,
  setFilterCategory,
  setRole,
  setSearchQuery,
  setSortBy,
  updateTransaction,
} from "../redux/slices/transactionsSlice";

function TransactionsList() {
  const [editTransaction, setEditTransaction] = useState(null);
  const [newTransaction, setNewTransaction] = useState({
    date: new Date().toISOString().split("T")[0],
    amount: "",
    category: "Salary",
    type: "income",
  });

  const allTransaction = useSelector(selectFilterAndSortedTransactions);
  const { sortBy, filterCategory, searchQuery, activeRole } = useSelector(
    (state) => state.transactions,
  );
  const dispatch = useDispatch();

  const handleEditTransaction = (id) => {
    const transaction = allTransaction.find((trxn) => trxn.id === id);
    if (!transaction) return;
    setEditTransaction(transaction);
  };

  const handleSaveTransaction = () => {
    dispatch(updateTransaction(editTransaction));
    setEditTransaction(null);
  };

  // Base input styling for consistency
  const inputClass =
    "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2";
  const labelClass = "block text-sm font-medium text-gray-700";
  const btnPrimaryClass =
    "inline-flex justify-center rounded-md border border-transparent bg-blue-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2";
  const btnSecondaryClass =
    "inline-flex items-center rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2";
  const btnDangerClass =
    "inline-flex items-center rounded-md border border-red-300 bg-white px-3 py-1.5 text-sm font-medium text-red-700 shadow-sm hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2";

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow rounded-lg border border-gray-200 font-sans text-gray-900 mt-8">
      {/* Control Panel */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 pb-6 border-b border-gray-200">
        {/* Search */}
        <div className="md:col-span-1">
          <label className={labelClass}>Search Transactions</label>
          <input
            type="text"
            placeholder="Search..."
            className={inputClass}
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          />
        </div>

        {/* Sort */}
        <div>
          <label className={labelClass}>Sort By</label>
          <select
            className={inputClass}
            value={sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value))}
          >
            <option value="">Default</option>
            <option value="amount">Amount</option>
            <option value="date">Date</option>
          </select>
        </div>

        {/* Filter */}
        <div>
          <label className={labelClass}>Filter By Type</label>
          <select
            className={inputClass}
            value={filterCategory}
            onChange={(e) => dispatch(setFilterCategory(e.target.value))}
          >
            <option value="All">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        {/* Role Toggle */}
        <div className="flex flex-col justify-end">
          <div className="flex items-center justify-between bg-gray-50 p-2 rounded-md border border-gray-200">
            <span className="text-xs font-semibold text-gray-500 tracking-wider uppercase">
              Role: {activeRole}
            </span>
            <button
              className="text-xs font-medium text-blue-600 hover:text-blue-800"
              onClick={() =>
                dispatch(setRole(activeRole === "admin" ? "user" : "admin"))
              }
            >
              Switch to {activeRole === "user" ? "Admin" : "User"}
            </button>
          </div>
        </div>
      </div>

      {/* Transaction List */}
      <div className="mb-8">
        <h2 className="text-lg font-medium text-gray-900 mb-4">
          Transaction Records
        </h2>
        {allTransaction.length === 0 ? (
          <p className="text-sm text-gray-500 italic">No transactions found.</p>
        ) : (
          <ul className="space-y-3">
            {allTransaction.map((transaction) => (
              <li
                key={transaction.id}
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 border border-gray-200 rounded-lg bg-gray-50 hover:bg-white transition-colors"
              >
                <div className="flex flex-col">
                  <span className="text-sm text-gray-500">
                    {transaction.date}
                  </span>
                  <div className="flex items-center mt-1">
                    <span className="text-base font-semibold text-gray-900 capitalize mr-2">
                      {transaction.category}
                    </span>
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${transaction.type === "income" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                    >
                      {transaction.type}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col sm:items-end mt-4 sm:mt-0">
                  <span className="text-lg font-bold text-gray-900 mb-2">
                    {transaction.type === "expense" ? "-" : "+"}₹
                    {transaction.amount}
                  </span>
                  {activeRole === "admin" && (
                    <div className="flex space-x-2">
                      <button
                        className={btnSecondaryClass}
                        onClick={() => handleEditTransaction(transaction.id)}
                      >
                        Edit
                      </button>
                      <button
                        className={btnDangerClass}
                        onClick={() => dispatch(deleteTransaction(transaction))}
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Edit Transaction Form */}
      {editTransaction && activeRole === "admin" && (
        <div className="mb-8 p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <h3 className="text-md font-medium text-gray-900 mb-4">
            Edit Transaction
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className={labelClass}>Category</label>
              <input
                type="text"
                className={inputClass}
                value={editTransaction.category}
                onChange={(e) =>
                  setEditTransaction({
                    ...editTransaction,
                    category: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <label className={labelClass}>Amount</label>
              <input
                type="number"
                className={inputClass}
                value={editTransaction.amount}
                onChange={(e) =>
                  setEditTransaction({
                    ...editTransaction,
                    amount: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <label className={labelClass}>Type</label>
              <select
                className={inputClass}
                value={editTransaction.type}
                onChange={(e) =>
                  setEditTransaction({
                    ...editTransaction,
                    type: e.target.value,
                  })
                }
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Date</label>
              <input
                type="date"
                className={inputClass}
                value={editTransaction.date}
                onChange={(e) =>
                  setEditTransaction({
                    ...editTransaction,
                    date: e.target.value,
                  })
                }
              />
            </div>
          </div>
          <div className="mt-4 flex justify-end space-x-2">
            <button
              className={btnSecondaryClass}
              onClick={() => setEditTransaction(null)}
            >
              Cancel
            </button>
            <button className={btnPrimaryClass} onClick={handleSaveTransaction}>
              Save Changes
            </button>
          </div>
        </div>
      )}

      {/* Add Transaction Form */}
      {activeRole === "admin" && (
        <div className="pt-6 border-t border-gray-200">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Add New Transaction
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className={labelClass}>Amount</label>
              <input
                type="number"
                className={inputClass}
                placeholder="0.00"
                value={newTransaction.amount}
                onChange={(e) =>
                  setNewTransaction({
                    ...newTransaction,
                    amount: Number(e.target.value),
                  })
                }
              />
            </div>
            <div>
              <label className={labelClass}>Type</label>
              <select
                className={inputClass}
                value={newTransaction.type}
                onChange={(e) =>
                  setNewTransaction({ ...newTransaction, type: e.target.value })
                }
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Category</label>
              <select
                className={inputClass}
                value={newTransaction.category}
                onChange={(e) =>
                  setNewTransaction({
                    ...newTransaction,
                    category: e.target.value,
                  })
                }
              >
                <option value="salary">Salary</option>
                <option value="food">Food</option>
                <option value="clothing">Clothing</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <button
                className={`${btnPrimaryClass} w-full`}
                onClick={() =>
                  dispatch(
                    addTransaction({ ...newTransaction, id: Date.now() }),
                  )
                }
              >
                Submit Transaction
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TransactionsList;
