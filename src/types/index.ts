export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  amount: number;
  date: string; // ISO format: "YYYY-MM-DD"
  category: string;
  type: TransactionType;
  description?: string;
}

export type UserRole = 'viewer' | 'admin';

export interface TransactionFilters {
  search: string;
  category: string; // 'all' or specific category
  type: TransactionType | 'all';
}

export interface MonthlyData {
  label: string; // e.g. "Jan"
  income: number;
  expense: number;
}

export interface CategoryInsight {
  category: string;
  total: number;
}

export interface InsightsResult {
  highestSpendingCategory: CategoryInsight | null;
  monthlyData: MonthlyData[];
}

export interface FinanceState {
  transactions: Transaction[];
  filters: TransactionFilters;
}

export interface FinanceActions {
  addTransaction: (tx: Transaction) => void;
  deleteTransaction: (id: string) => void;
  setFilters: (filters: Partial<TransactionFilters>) => void;
  setTransactions: (txs: Transaction[]) => void;
}

export type FinanceStore = FinanceState & FinanceActions;

export interface UserState {
  role: UserRole;
  setRole: (role: UserRole) => void;
}