export default function SummaryCards({ total = 0, aryanTotal = 0, siddarthTotal = 0, balance = 0 }) {
  const percent = (v) => (total ? Math.round((v / total) * 100) : 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="stat-card p-4">
        <div className="text-sm muted uppercase">Total</div>
        <div className="text-2xl font-bold mt-2">₹{total}</div>
        <div className="text-sm muted mt-1">combined</div>
      </div>

      <div className="stat-card p-4">
        <div className="text-sm muted uppercase">Aryan Paid</div>
        <div className="text-2xl font-bold mt-2">₹{aryanTotal}</div>
        <div className="text-sm muted mt-1">{percent(aryanTotal)}% share</div>
      </div>

      <div className="stat-card p-4">
        <div className="text-sm muted uppercase">Siddarth Paid</div>
        <div className="text-2xl font-bold mt-2">₹{siddarthTotal}</div>
        <div className="text-sm muted mt-1">{percent(siddarthTotal)}% share</div>
      </div>

      <div className="stat-card p-4">
        <div className="text-sm muted uppercase">Balance</div>
        <div className="text-2xl font-bold mt-2">₹{Math.abs(balance)}</div>
        <div className="text-sm muted mt-1">{balance === 0 ? 'settled' : balance > 0 ? 'Siddarth owes' : 'Aryan owes'}</div>
      </div>
    </div>
  );
}