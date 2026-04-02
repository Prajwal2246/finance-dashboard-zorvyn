import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Dashboard from "./components/Dashboard";
import TransactionsList from "./components/TransactionsList.jsx";
import Insights from "./components/Insights.jsx";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/transactions" element={<TransactionsList />} />
        <Route path="/insights" element={<Insights />} />
      </Routes>
    </>
  );
}

export default App;
