import { create } from 'zustand';
import type { FinanceStore } from '../types';

export const useFinanceStore = create<FinanceStore>((set) => ({
  // ==============================
  // State
  // ==============================
  transactions: [],

  filters: {
    search: '',
    category: 'all',
    type: 'all',
  },

  // ==============================
  // Actions
  // ==============================

  addTransaction: (tx) =>
    set((state) => ({
      transactions: [tx, ...state.transactions],
    })),

  deleteTransaction: (id) =>
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== id),
    })),

  setTransactions: (txs) =>
    set(() => ({
      transactions: txs,
    })),

  setFilters: (filters) =>
    set((state) => ({
      filters: {
        ...state.filters,
        ...filters,
      },
    })),
}));