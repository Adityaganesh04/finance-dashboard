import type { Transaction } from '../types';

export const mockTransactions: Transaction[] = [
  // NOVEMBER
  {
    id: '1',
    date: '2025-11-01',
    amount: 50000,
    category: 'Salary',
    type: 'income',
    description: 'Monthly salary',
  },
  {
    id: '2',
    date: '2025-11-03',
    amount: 1200.5,
    category: 'Food',
    type: 'expense',
  },
  {
    id: '3',
    date: '2025-11-08',
    amount: 3000,
    category: 'Rent',
    type: 'expense',
  },
  {
    id: '4',
    date: '2025-11-12',
    amount: 799.99,
    category: 'Shopping',
    type: 'expense',
  },
  {
    id: '5',
    date: '2025-11-20',
    amount: 2000,
    category: 'Freelance',
    type: 'income',
  },

  // DECEMBER
  {
    id: '6',
    date: '2025-12-01',
    amount: 50000,
    category: 'Salary',
    type: 'income',
  },
  {
    id: '7',
    date: '2025-12-05',
    amount: 1500,
    category: 'Food',
    type: 'expense',
  },
  {
    id: '8',
    date: '2025-12-10',
    amount: 3200,
    category: 'Rent',
    type: 'expense',
  },
  {
    id: '9',
    date: '2025-12-15',
    amount: 450.75,
    category: 'Transport',
    type: 'expense',
  },
  {
    id: '10',
    date: '2025-12-22',
    amount: 5000,
    category: 'Freelance',
    type: 'income',
  },

  // JANUARY
  {
    id: '11',
    date: '2026-01-01',
    amount: 50000,
    category: 'Salary',
    type: 'income',
  },
  {
    id: '12',
    date: '2026-01-04',
    amount: 1800.2,
    category: 'Food',
    type: 'expense',
  },
  {
    id: '13',
    date: '2026-01-09',
    amount: 3000,
    category: 'Rent',
    type: 'expense',
  },
  {
    id: '14',
    date: '2026-01-14',
    amount: 999.49,
    category: 'Shopping',
    type: 'expense',
  },
  {
    id: '15',
    date: '2026-01-25',
    amount: 7000,
    category: 'Bonus',
    type: 'income',
  },
];