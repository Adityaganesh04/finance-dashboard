import { useEffect, useMemo } from 'react';
import { useFinanceStore } from './store/useFinanceStore';
import { useUserStore } from './store/useUserStore';
import { mockTransactions } from './data/mockData';
import { calculateInsights } from './utils/analytics';

import Layout from './components/Layout';
import Charts from './components/Charts';
import SummaryCards from './components/SummaryCards';
import TransactionTable from './components/TransactionTable';

export default function App() {
  // ================= USER =================
  const role = useUserStore((s) => s.role);

  // ================= FINANCE =================
  const transactions = useFinanceStore((s) => s.transactions);
  const setTransactions = useFinanceStore((s) => s.setTransactions);
  const addTransaction = useFinanceStore((s) => s.addTransaction);
  const deleteTransaction = useFinanceStore((s) => s.deleteTransaction);

  const filters = useFinanceStore((s) => s.filters);
  const setFilters = useFinanceStore((s) => s.setFilters);

  // ================= INIT =================
  useEffect(() => {
    setTransactions(mockTransactions);
  }, [setTransactions]);

  // ================= FILTER =================
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((t) =>
        filters.category === 'all' ? true : t.category === filters.category
      )
      .filter((t) =>
        filters.type === 'all' ? true : t.type === filters.type
      )
      .filter((t) =>
        t.category.toLowerCase().includes(filters.search.toLowerCase())
      );
  }, [transactions, filters]);

  // ================= ANALYTICS =================
  const insights = useMemo(
    () => calculateInsights(filteredTransactions),
    [filteredTransactions]
  );

  const totalIncome = insights.monthlyData.reduce(
    (sum, m) => sum + m.income,
    0
  );

  const totalExpense = insights.monthlyData.reduce(
    (sum, m) => sum + m.expense,
    0
  );

  // ================= ACTIONS =================
  const handleAdd = () => {
    addTransaction({
      id: Date.now().toString(),
      amount: 250,
      date: new Date().toISOString().split('T')[0],
      category: 'Misc',
      type: 'expense',
    });
  };

  const categories = useMemo(
    () => ['all', ...new Set(transactions.map((t) => t.category))],
    [transactions]
  );

  return (
    <Layout>
      {/* ================= FILTERS ================= */}
      <section className="flex flex-wrap gap-3 bg-gray-800 p-4 rounded-xl shadow-md">
        <input
          value={filters.search}
          onChange={(e) =>
            setFilters({ search: e.target.value })
          }
          placeholder="Search category..."
          className="bg-gray-700 border border-gray-600 px-3 py-2 rounded-md text-white"
        />

        <select
          value={filters.category}
          onChange={(e) =>
            setFilters({ category: e.target.value })
          }
          className="bg-gray-700 border border-gray-600 px-3 py-2 rounded-md text-white"
        >
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <select
          value={filters.type}
          onChange={(e) =>
            setFilters({ type: e.target.value as any })
          }
          className="bg-gray-700 border border-gray-600 px-3 py-2 rounded-md text-white"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </section>

      {/* ================= SUMMARY ================= */}
      <SummaryCards
        totalIncome={totalIncome}
        totalExpense={totalExpense}
        topCategory={
          insights.highestSpendingCategory?.category || null
        }
      />

      {/* ================= CHARTS ================= */}
      <section className="bg-gray-800 p-5 rounded-xl shadow-md">
        <Charts
          monthlyData={insights.monthlyData}
          transactions={filteredTransactions}
        />
      </section>

      {/* ================= ADMIN ACTION ================= */}
      {role === 'admin' && (
        <div className="flex justify-end">
          <button
            onClick={handleAdd}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md"
          >
            + Add Transaction
          </button>
        </div>
      )}

      {/* ================= TABLE ================= */}
      <TransactionTable
        data={filteredTransactions}
        role={role}
        onDelete={deleteTransaction}
      />
    </Layout>
  );
}