import type { Transaction } from '../types';
import { currencyFormatter } from '../utils/formatters';

interface Props {
  data: Transaction[];
  role: 'viewer' | 'admin';
  onDelete: (id: string) => void;
}

export default function TransactionTable({
  data,
  role,
  onDelete,
}: Props) {
  return (
    <section className="bg-gray-800 p-5 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">
        Transactions ({data.length})
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-gray-700 text-gray-400">
            <tr>
              <th className="p-2 text-left">Date</th>
              <th className="p-2 text-left">Category</th>
              <th className="p-2 text-left">Type</th>
              <th className="p-2 text-left">Amount</th>
              {role === 'admin' && (
                <th className="p-2 text-left">Action</th>
              )}
            </tr>
          </thead>

          <tbody>
            {data.map((tx) => (
              <tr
                key={tx.id}
                className="border-b border-gray-700 hover:bg-gray-700"
              >
                <td className="p-2">{tx.date}</td>
                <td className="p-2">{tx.category}</td>

                <td
                  className={`p-2 font-medium ${
                    tx.type === 'income'
                      ? 'text-green-400'
                      : 'text-red-400'
                  }`}
                >
                  {tx.type}
                </td>

                <td className="p-2 font-medium">
                  {currencyFormatter.format(tx.amount)}
                </td>

                {role === 'admin' && (
                  <td className="p-2">
                    <button
                      onClick={() => onDelete(tx.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data.length === 0 && (
        <p className="text-gray-400 mt-4 text-center">
          No transactions found
        </p>
      )}
    </section>
  );
}