interface Props {
  totalIncome: number;
  totalExpense: number;
  topCategory: string | null;
}

export default function SummaryCards({
  totalIncome,
  totalExpense,
  topCategory,
}: Props) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h3 className="text-gray-500 text-sm">Total Income</h3>
        <p className="text-2xl font-semibold text-green-600 mt-2">
          ₹{totalIncome.toFixed(2)}
        </p>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h3 className="text-gray-500 text-sm">Total Expense</h3>
        <p className="text-2xl font-semibold text-red-500 mt-2">
          ₹{totalExpense.toFixed(2)}
        </p>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h3 className="text-gray-500 text-sm">Top Category</h3>
        <p className="text-2xl font-semibold mt-2">
          {topCategory || '—'}
        </p>
      </div>
    </section>
  );
}