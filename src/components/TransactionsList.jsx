import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  selectFilterAndSortedTransactions,
  setFilterCategory,
  setRole,
  setSearchQuery,
  setSortBy,
} from "../redux/slices/transactionsSlice";

function TransactionsList() {
  const allTransaction = useSelector(selectFilterAndSortedTransactions);
  const { sortBy, filterCategory, searchQuery, activeRole } = useSelector(
    (state) => state.transactions,
  );
  const dispatch = useDispatch();

  return (
    <div>
      <div>
        {/* search input */}
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        />
        {/* role based view */}
        <div>
          <p>role:{activeRole.toUpperCase()} </p>
          <button
            onClick={() =>
              dispatch(setRole(activeRole === "admin" ? "user" : "admin"))
            }
          >
            Switch to {activeRole === "user" ? "Admin" : "User"}
          </button>
        </div>
        {/* sort by amount or date */}
        <label>Sort By: </label>
        <select
          value={sortBy}
          onChange={(e) => dispatch(setSortBy(e.target.value))}
        >
          <option value="">select</option>
          <option value="amount">Amount</option>
          <option value="date">Date</option>
        </select>

        {/* filter options-all,income,expense */}

        <div>
          <label>Filter By: </label>
          <select
            value={filterCategory}
            onChange={(e) => dispatch(setFilterCategory(e.target.value))}
          >
            <option value="All">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </div>

      {/* rendering all transaction  */}
      <div>
        <ul>
          {allTransaction.map((transaction) => {
            return (
              <div key={transaction.id} className="border">
                <p>
                  {transaction.date} - {transaction.category}({transaction.type}
                  ): {transaction.amount}
                </p>
                <div>
                  {activeRole === "admin" ? (
                    <p>
                      <button>edit transaction</button>
                      <button>delete transaction</button>
                    </p>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            );
          })}
        </ul>
      </div>

      {/* admin user  */}
      {activeRole === "admin" ? (
        <div>
          <h2>Add transaction</h2>
          <input type="text" placeholder="" />
          <button>Add</button>
        </div>
      ) : (
        ""
      )}
    </div>
  );
}

export default TransactionsList;
