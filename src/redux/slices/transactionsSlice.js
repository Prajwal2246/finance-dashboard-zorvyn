import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  allTransaction: [
    {
      id: 1,
      amount: 2000,
      category: "Salary",
      type: "income",
      date: "2026-03-01",
    },
    {
      id: 3,
      amount: 2000,
      category: "Salary",
      type: "income",
      date: "2026-03-04",
    },
    {
      id: 2,
      amount: 1000,
      category: "Food",
      type: "expense",
      date: "2026-03-02",
    },
  ],
  activeRole: "user", //user or admin
  filterCategory: "All", //all or income or expense
  sortBy: "date", //date or amount
  searchQuery: "",
  mode: "light",
};
const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    addTransaction: (state, action) => {
      state.allTransaction.push(action.payload);
    },
    deleteTransaction: (state, action) => {
      state.allTransaction = state.allTransaction.filter(
        (transaction) => transaction.id !== action.payload.id,
      );
    },
    setRole: (state, action) => {
      state.activeRole = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setFilterCategory: (state, action) => {
      state.filterCategory = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    updateTransaction: (state, action) => {
      const { id } = action.payload;
      const index = state.allTransaction.findIndex((trxn) => trxn.id === id);
      if (index != -1) {
        state.allTransaction[index] = action.payload;
      }
    },
    toggleTheme: (state, action) => {
      state.mode = state.mode === "light" ? "dark" : "light";
    },
    

  },
});

/* selectors */
export const selectFilterAndSortedTransactions = (state) => {
  const { allTransaction, searchQuery, filterCategory, sortBy } =
    state.transactions;

  let results = [...allTransaction];

  if (filterCategory !== "All") {
    results = results.filter(
      (transaction) => transaction.type === filterCategory,
    );
  }
  if (searchQuery !== "") {
    results = results.filter(
      (transaction) =>
        transaction.category
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        transaction.type.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }

  if (sortBy === "amount") {
    results.sort((a, b) => b.amount - a.amount);
  } else if (sortBy === "date") {
    results.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  return results;
};

export const {
  addTransaction,
  deleteTransaction,
  setRole,
  setSearchQuery,
  setFilterCategory,
  setSortBy,
  updateTransaction,
  toggleTheme,

} = transactionSlice.actions;
export default transactionSlice.reducer;
