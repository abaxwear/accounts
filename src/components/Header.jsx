export default function Header({ expenseCount = 0 }) {
  return (
    <header className="header">
      <div className="header-left">
        <div className="avatars">
          <div className="av av-a">A</div>
          <div className="av av-s">S</div>
        </div>
        <div>
          <h1 className="header-title">Shared Ledger</h1>
          <p className="header-sub">Aryan & Siddarth · Breakfast, Lunch & Dinner</p>
        </div>
      </div>
      <div className="header-badge">
        {expenseCount} transaction{expenseCount !== 1 ? "s" : ""}
      </div>
    </header>
  );
}