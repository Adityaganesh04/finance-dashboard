import type { Transaction } from '../types';
import { currencyFormatter } from '../utils/formatters';

interface Props {
  tx: Transaction;
  role: 'viewer' | 'admin';
  onDelete: (id: string) => void;
}

export default function TransactionCard({
  tx,
  role,
  onDelete,
}: Props) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">{tx.category}</h3>

        <span
          className={`text-xs px-2 py-1 rounded ${
            tx.type === 'income'
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {tx.type}
        </span>
      </div>

      <p className="text-sm text-gray-500 mt-1">{tx.date}</p>

      <p className="text-lg font-bold mt-2">
        {currencyFormatter.format(tx.amount)}
      </p>

      {role === 'admin' && (
        <button
          onClick={() => onDelete(tx.id)}
          className="mt-2 text-red-500 text-sm"
        >
          Delete
        </button>
      )}
    </div>
  );
}