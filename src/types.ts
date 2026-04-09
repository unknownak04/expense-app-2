export interface Transaction {
  id: string;
  amount: number;
  description: string;
  date: string; // ISO string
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

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  totalBalance: number;
}
