import { useEffect, useMemo, useState } from "react";

import Header from "../components/Header";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import SummaryCards from "../components/SummaryCards";
import SettlementCard from "../components/SettlementCard";
import MealBreakdown from "../components/MealBreakdown";

export default function Home() {

  // Selected meal modal
  const [selectedMeal, setSelectedMeal] = useState(null);

  const openMeal = (meal) => setSelectedMeal(meal);
  const closeMeal = () => setSelectedMeal(null);

  // =========================
  // LOCAL STORAGE LOAD
  // =========================

  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = localStorage.getItem("expenses");

      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("LocalStorage Error:", error);
      return [];
    }
  });

  // =========================
  // AUTO SAVE
  // =========================

  useEffect(() => {
    localStorage.setItem(
      "expenses",
      JSON.stringify(expenses)
    );
  }, [expenses]);

  // =========================
  // ADD EXPENSE
  // =========================

  const addExpense = (expense) => {
    const newExpense = {
      id: Date.now(),

      amount: Number(expense.amount),

      meal: expense.meal,

      paidBy: expense.paidBy,

      items: expense.items || "",

    date: new Date().toLocaleDateString("en-GB"),

      createdAt: new Date().toISOString(),
    };

    setExpenses((prev) => [newExpense, ...prev]);
  };

  // =========================
  // DELETE EXPENSE
  // =========================

  const deleteExpense = (id) => {
    setExpenses((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  // =========================
  // CLEAR ALL
  // =========================

  const clearAllExpenses = () => {
    const confirmDelete = window.confirm(
      "Delete all expenses?"
    );

    if (!confirmDelete) return;

    localStorage.removeItem("expenses");

    setExpenses([]);
  };

  // =========================
  // TOTALS
  // =========================

  const aryanTotal = useMemo(() => {
    return expenses
      .filter((e) => e.paidBy === "Aryan")
      .reduce((sum, item) => sum + item.amount, 0);
  }, [expenses]);

  const siddarthTotal = useMemo(() => {
    return expenses
      .filter((e) => e.paidBy === "Siddarth")
      .reduce((sum, item) => sum + item.amount, 0);
  }, [expenses]);

  const totalExpense = aryanTotal + siddarthTotal;

  // =========================
  // MEAL TOTALS
  // =========================

  const mealTotals = useMemo(() => {
    return {
      Breakfast: expenses
        .filter((e) => e.meal === "Breakfast")
        .reduce((s, i) => s + i.amount, 0),

      Lunch: expenses
        .filter((e) => e.meal === "Lunch")
        .reduce((s, i) => s + i.amount, 0),

      Dinner: expenses
        .filter((e) => e.meal === "Dinner")
        .reduce((s, i) => s + i.amount, 0),
    };
  }, [expenses]);

  // =========================
  // RUNNING LEDGER BALANCE
  // + = Siddarth owes Aryan
  // - = Aryan owes Siddarth
  // =========================

  const balance = useMemo(() => {

    let runningBalance = 0;

    [...expenses]
      .reverse()
      .forEach((expense) => {

        const half = expense.amount / 2;

        if (expense.paidBy === "Aryan") {
          runningBalance += half;
        } else {
          runningBalance -= half;
        }
      });

    return runningBalance;

  }, [expenses]);

  // =========================
  // UI
  // =========================

  return (
    <div className="min-h-screen bg-app">

      <div className="max-w-6xl mx-auto p-6">

        {/* HEADER */}
        <Header expenseCount={expenses.length} />

        {/* SUMMARY */}
        <div className="mb-6">
          <SummaryCards
            total={totalExpense}
            aryanTotal={aryanTotal}
            siddarthTotal={siddarthTotal}
            balance={balance}
          />
        </div>

        {/* SETTLEMENT */}
        <div className="mb-6">
          <SettlementCard
            aryanTotal={aryanTotal}
            siddarthTotal={siddarthTotal}
            balance={balance}
            total={totalExpense}
          />
        </div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">

          {/* LEFT */}
          <div>
            <MealBreakdown
              mealTotals={mealTotals}
              total={totalExpense}
              onSelectMeal={openMeal}
            />
          </div>

          {/* RIGHT */}
          <div className="card p-6">

            <div className="flex items-center justify-between mb-4">

              <h2 className="text-xl font-semibold">
                Add Expense
              </h2>

              {expenses.length > 0 && (
                <button
                  onClick={clearAllExpenses}
                  className="
                    px-4 py-2 rounded-xl
                    bg-red-500/10
                    text-red-400
                    hover:bg-red-500/20
                    transition
                    text-sm
                    font-medium
                  "
                >
                  Clear All
                </button>
              )}

            </div>

            <ExpenseForm addExpense={addExpense} />

          </div>
        </div>

        {/* TRANSACTIONS */}
        <div className="card overflow-hidden">

          <div
            className="p-6 border-b"
            style={{
              borderBottom:
                "1px solid rgba(255,255,255,0.05)",
            }}
          >
            <div className="flex items-center justify-between">

              <h2 className="text-xl font-semibold">
                Recent Transactions
              </h2>

              <div className="text-sm text-slate-400">
                {expenses.length} Entries
              </div>

            </div>
          </div>

          <div className="p-6">

            <ExpenseList
              expenses={expenses}
              deleteExpense={deleteExpense}
            />

          </div>
        </div>

        {/* Meal modal */}
        {selectedMeal && (
          <div className="meal-modal fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/60" onClick={closeMeal} />

            <div className="relative max-w-2xl w-full p-6">
              <div className="card p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">{selectedMeal} — Items</h3>
                    <div className="text-sm muted">Transactions for {selectedMeal}</div>
                  </div>
                  <div>
                    <button onClick={closeMeal} className="px-3 py-1 rounded bg-white/5">Close</button>
                  </div>
                </div>

                <div className="space-y-3 max-h-72 overflow-auto">
                  {expenses.filter((e) => e.meal === selectedMeal).length === 0 ? (
                    <div className="muted p-6 text-center">No transactions for {selectedMeal}</div>
                  ) : (
                    expenses
                      .filter((e) => e.meal === selectedMeal)
                      .map((t) => (
                        <div key={t.id} className="flex items-center justify-between p-3 border-b">
                          <div>
                            <div className="font-semibold">{t.items || t.meal}</div>
                            <div className="text-sm muted">{t.date} • Paid by {t.paidBy}</div>
                          </div>

                          <div className="text-right">
                            <div className="font-bold">₹{t.amount}</div>
                            <div className="text-sm muted">{t.createdAt ? new Date(t.createdAt).toLocaleTimeString() : ''}</div>
                          </div>
                        </div>
                      ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}