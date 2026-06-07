import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

export default function ExpenseForm({ addExpense }) {

  // LOAD SAVED FORM DATA
  const [amount, setAmount] = useState(() => {
    return localStorage.getItem("expense_amount") || "";
  });

  const [meal, setMeal] = useState(() => {
    return localStorage.getItem("expense_meal") || "Breakfast";
  });

  const [paidBy, setPaidBy] = useState(() => {
    return localStorage.getItem("expense_paidBy") || "Aryan";
  });

  const [items, setItems] = useState(() => {
    return localStorage.getItem("expense_items") || "";
  });

  // SAVE TO LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("expense_amount", amount);
  }, [amount]);

  useEffect(() => {
    localStorage.setItem("expense_meal", meal);
  }, [meal]);

  useEffect(() => {
    localStorage.setItem("expense_paidBy", paidBy);
  }, [paidBy]);

  useEffect(() => {
    localStorage.setItem("expense_items", items);
  }, [items]);

  // SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!amount) return;

    addExpense({
      amount: Number(amount),
      meal,
      paidBy,
      items: items.trim(),
    });

    // RESET
    setAmount("");
    setItems("");
    setMeal("Breakfast");
    setPaidBy("Aryan");

    // CLEAR STORAGE
    localStorage.removeItem("expense_amount");
    localStorage.removeItem("expense_items");
    localStorage.removeItem("expense_meal");
    localStorage.removeItem("expense_paidBy");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
        bg-[#07152d]/90
        border border-white/10
        rounded-3xl
        p-5
        shadow-xl
        backdrop-blur
      "
    >
      {/* HEADER */}
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-white">
          Add Expense
        </h2>

        <p className="text-slate-400 text-sm mt-1">
          Track your daily expenses
        </p>
      </div>

      {/* FORM */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">

        {/* Amount */}
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0"
          step="0.01"
          className="
            w-full h-12
            rounded-2xl
            bg-[#0d1f3b]
            border border-white/10
            px-3
            text-white
            placeholder:text-slate-500
            outline-none
            transition-all duration-200
            focus:border-blue-500
            focus:bg-[#11264a]
          "
        />

        {/* Meal */}
        <select
          value={meal}
          onChange={(e) => setMeal(e.target.value)}
          className="
            w-full h-12
            rounded-2xl
            bg-[#0d1f3b]
            border border-white/10
            px-3
            text-white
            outline-none
            transition-all duration-200
            focus:border-blue-500
            focus:bg-[#11264a]
          "
        >
          <option className="text-black">Breakfast</option>
          <option className="text-black">Lunch</option>
          <option className="text-black">Dinner</option>
        </select>

        {/* Items */}
        <input
          type="text"
          placeholder="Items"
          value={items}
          onChange={(e) => setItems(e.target.value)}
          className="
            w-full h-12
            rounded-2xl
            bg-[#0d1f3b]
            border border-white/10
            px-3
            text-white
            placeholder:text-slate-500
            outline-none
            transition-all duration-200
            focus:border-blue-500
            focus:bg-[#11264a]
          "
        />

        {/* Paid By */}
        <select
          value={paidBy}
          onChange={(e) => setPaidBy(e.target.value)}
          className="
            w-full h-12
            rounded-2xl
            bg-[#0d1f3b]
            border border-white/10
            px-3
            text-white
            outline-none
            transition-all duration-200
            focus:border-blue-500
            focus:bg-[#11264a]
          "
        >
          <option className="text-black">Aryan</option>
          <option className="text-black">Siddarth</option>
        </select>
      </div>

      {/* BUTTON */}
      <div className="mt-5 flex justify-end">
        <button
          type="submit"
          className="
            h-12 px-6
            rounded-2xl
            bg-blue-600
            hover:bg-blue-500
            text-white
            font-semibold
            flex items-center gap-2
            transition-all duration-200
            shadow-lg shadow-blue-900/30
          "
        >
          <Plus className="w-4 h-4" />
             Add Expense
        </button>
      </div>
    </form>
  );
}