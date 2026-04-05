import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

import type { MonthlyData, Transaction } from '../types';

interface Props {
  monthlyData: MonthlyData[];
  transactions: Transaction[];
}

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6'];

export default function Charts({ monthlyData, transactions }: Props) {
  const categoryMap: Record<string, number> = {};

  transactions.forEach((tx) => {
    if (tx.type === 'expense') {
      categoryMap[tx.category] =
        (categoryMap[tx.category] || 0) + tx.amount;
    }
  });

  const pieData = Object.entries(categoryMap).map(
    ([category, value]) => ({
      name: category,
      value: Number(value.toFixed(2)), // float safe
    })
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <h3 className="mb-4 font-semibold text-gray-700">
          Income vs Expense
        </h3>

        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={monthlyData}>
            <XAxis dataKey="label" />
            <YAxis />
            <Tooltip />

            <Line
              type="monotone"
              dataKey="income"
              stroke="#3b82f6"
              strokeWidth={2}
            />

            <Line
              type="monotone"
              dataKey="expense"
              stroke="#ef4444"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div>
        <h3 className="mb-4 font-semibold text-gray-700">
          Spending Breakdown
        </h3>

        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              outerRadius={90}
            >
              {pieData.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}