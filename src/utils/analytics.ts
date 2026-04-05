import type { Transaction, InsightsResult } from '../types';

export function calculateInsights(
  transactions: Transaction[]
): InsightsResult {

  const expenseMap: Record<string, number> = {};

  transactions.forEach((tx) => {
    if (tx.type === 'expense') {
      expenseMap[tx.category] =
        (expenseMap[tx.category] || 0) + tx.amount;
    }
  });

  const highestSpendingCategory = Object.entries(expenseMap)
    .sort((a, b) => b[1] - a[1])
    .map(([category, total]) => ({
        category,
        total: Number(total.toFixed(2)),
    }))[0] || null;

  const monthlyMap: Record<
    string,
    { income: number; expense: number; timestamp: number }
  > = {};

  transactions.forEach((tx) => {
    const date = new Date(tx.date);

    const key = `${date.getFullYear()}-${date.getMonth()}`;
    const timestamp = new Date(
      date.getFullYear(),
      date.getMonth(),
      1
    ).getTime();

    if (!monthlyMap[key]) {
      monthlyMap[key] = {
        income: 0,
        expense: 0,
        timestamp,
      };
    }

    if (tx.type === 'income') {
      monthlyMap[key].income += tx.amount;
    } else {
      monthlyMap[key].expense += tx.amount;
    }
  });

  const monthlyData = Object.values(monthlyMap)
    .sort((a, b) => a.timestamp - b.timestamp)
    .map((m) => ({
        label: new Date(m.timestamp).toLocaleString('default', {
        month: 'short',
        }),
        income: Number(m.income.toFixed(2)),
        expense: Number(m.expense.toFixed(2)),
    }));

  return {
    highestSpendingCategory,
    monthlyData,
  };
}