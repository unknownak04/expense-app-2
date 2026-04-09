export interface Transaction {
  id: string;
  amount: number;
  description: string;
  date: string;
  category: string;
  tags: string[];
  type: 'expense' | 'income';
  userId: string;
  createdAt: any;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
  type: 'fixed' | 'growth' | 'lifestyle' | 'essentials';
  userId: string;
}
