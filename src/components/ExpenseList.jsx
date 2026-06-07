export default function ExpenseList({ expenses, deleteExpense }) {
  return (
    <div>
      {expenses.length === 0 ? (
        <div className="p-16 text-center text-slate-500">No expenses added yet</div>
      ) : (
        <div className="space-y-2">
          {expenses.map((item) => (
            <div
              key={item.id}
              className="card p-4 md:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3 hover:shadow-lg transition-shadow"
            >
              <div className="md:w-1/2">
                <div className="text-sm muted">{item.date}</div>
                <div className="font-semibold">{item.items || item.meal}</div>
              </div>

              <div className="flex items-center justify-between md:w-1/3 mt-3 md:mt-0">
                <div className="text-slate-200 font-bold text-lg">₹{item.amount}</div>
                <div className="text-sm muted">Paid by {item.paidBy}</div>
              </div>

              <div className="flex items-center gap-3 md:w-1/6 justify-end mt-3 md:mt-0">
                <button onClick={() => deleteExpense && deleteExpense(item.id)} className="text-red-500 hover:text-red-700">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}