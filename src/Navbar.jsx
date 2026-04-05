import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "./redux/slices/transactionsSlice";

function Navbar() {
  const mode = useSelector((state) => state.transactions.mode);
  const dispatch = useDispatch();
  return (
    <div className="flex  w-screen justify-end p-2 mr-4 ">
      <button
        className={`border rounded-xl p-2 cursor-pointer  ${mode === "light" ? "bg-black text-white" : "bg-white text-black"}`}
        onClick={() => dispatch(toggleTheme())}
      >
        {mode === "light" ? "Dark Mode" : "Light Mode"}
      </button>
    </div>
  );
}

export default Navbar;
