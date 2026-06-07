export default function SettlementCard({ aryanTotal = 0, siddarthTotal = 0, balance = 0, total = 0 }) {
  const positive = balance > 0;
  const settled = balance === 0;

  return (
    <div className="card p-5">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h3 className="text-sm muted">Settlement</h3>
          <div className={`mt-2 text-xl font-bold ${settled ? 'text-green-600' : 'text-slate-900'}`}>
            {settled ? 'All Settled ✅' : positive ? `Siddarth owes Aryan ₹${balance}` : `Aryan owes Siddarth ₹${Math.abs(balance)}`}
          </div>
        </div>

        <div className="text-right">
          <div className="text-sm muted">Total</div>
          <div className="font-semibold">₹{total}</div>
          <div className="text-sm mt-2">Aryan: ₹{aryanTotal}</div>
          <div className="text-sm">Siddarth: ₹{siddarthTotal}</div>
        </div>
      </div>
    </div>
  );
}