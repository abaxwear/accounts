export default function MealBreakdown({ mealTotals = {}, total = 0, onSelectMeal }) {
  const breakfast = mealTotals.Breakfast ?? 0;
  const lunch = mealTotals.Lunch ?? 0;
  const dinner = mealTotals.Dinner ?? 0;
  const pct = (v) => (total ? Math.round((v / total) * 100) : 0);

  return (
    <div className="card p-6">
      <h3 className="text-sm muted mb-4">MEAL BREAKDOWN</h3>

      <div className="space-y-4 meal-list">
        <button type="button" onClick={() => onSelectMeal && onSelectMeal('Breakfast')} className="w-full text-left">
          <div className="flex items-center justify-between py-2">
            <div className="muted">Breakfast</div>
            <div className="muted">₹{breakfast}</div>
          </div>
          <div className="progress"><span style={{ width: `${pct(breakfast)}%` }} /></div>
        </button>

        <button type="button" onClick={() => onSelectMeal && onSelectMeal('Lunch')} className="w-full text-left">
          <div className="flex items-center justify-between py-2">
            <div className="muted">Lunch</div>
            <div className="muted">₹{lunch}</div>
          </div>
          <div className="progress"><span style={{ width: `${pct(lunch)}%` }} /></div>
        </button>

        <button type="button" onClick={() => onSelectMeal && onSelectMeal('Dinner')} className="w-full text-left">
          <div className="flex items-center justify-between py-2">
            <div className="muted">Dinner</div>
            <div className="muted">₹{dinner}</div>
          </div>
          <div className="progress"><span style={{ width: `${pct(dinner)}%` }} /></div>
        </button>
      </div>
    </div>
  );
}
