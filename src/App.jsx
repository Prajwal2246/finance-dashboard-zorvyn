import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Dashboard from "./components/Dashboard";
import TransactionsList from "./components/TransactionsList.jsx";
import Insights from "./components/Insights.jsx";
import Navbar from "./Navbar.jsx";
import { useEffect } from "react";
import { useSelector } from "react-redux";

function App() {
  const mode = useSelector((state) => state.transactions.mode);

  useEffect(() => {
    document.body.className = mode;
  }, [mode]);
  return (
    <div
      className={
        mode === "light"
          ? "min-h-screen bg-white text-black"
          : "min-h-screen bg-gray-900 text-white"
      }
    >
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/transactions" element={<TransactionsList />} />
        <Route path="/insights" element={<Insights />} />
      </Routes>
    </div>
  );
}

export default App;
