export interface Category {
  id: string;
  emoji: string;
  label: string;
  color: string;
}

export interface Expense {
  id: string;
  amount: number; // in cents
  categoryId: string;
  note?: string;
  createdAt: string; // ISO string
}

export interface Budget {
  categoryId: string;
  monthlyLimit: number; // in cents
  updatedAt: string; // ISO string
}
