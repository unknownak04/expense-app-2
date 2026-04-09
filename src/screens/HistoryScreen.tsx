import React, { useEffect, useState } from 'react';
import { Search, Tag as TagIcon, Calendar, CreditCard, ChevronDown, ShoppingBag, Utensils, Zap, HeartPulse, Car, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { db, auth } from '../lib/firebase';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { Transaction } from '../types';
import { ExpenseItem } from '../components/UI';

export function HistoryScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, 'transactions'),
      where('userId', '==', auth.currentUser.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Transaction));
      setTransactions(docs);
    });

    return () => unsubscribe();
  }, []);

  const filteredTransactions = transactions.filter(t => 
    t.description.toLowerCase().includes(search.toLowerCase()) ||
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  const getIcon = (category: string) => {
    switch (category) {
      case 'Dining Out': return <Utensils size={24} />;
      case 'Transport': return <Car size={24} />;
      case 'Shopping': return <ShoppingBag size={24} />;
      case 'Utilities': return <Zap size={24} />;
      case 'Health': return <HeartPulse size={24} />;
      default: return <ShoppingBag size={24} />;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-6 max-w-2xl mx-auto pb-32"
    >
      <section className="mt-4 mb-8">
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search size={20} className="text-secondary" />
          </div>
          <input 
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transactions..."
            className="w-full bg-surface-container-low border-none rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary/30 focus:bg-surface-container-lowest transition-all text-on-surface"
          />
        </div>

        <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar pb-2">
          <button className="bg-primary text-on-primary px-5 py-2 rounded-full text-xs font-medium flex items-center gap-2 whitespace-nowrap">
            All Time
            <ChevronDown size={16} />
          </button>
          <button className="bg-secondary-container text-on-secondary-container px-5 py-2 rounded-full text-xs font-medium flex items-center gap-2 hover:bg-surface-container-high transition-colors whitespace-nowrap">
            <TagIcon size={16} />
            Tags
          </button>
          <button className="bg-secondary-container text-on-secondary-container px-5 py-2 rounded-full text-xs font-medium flex items-center gap-2 hover:bg-surface-container-high transition-colors whitespace-nowrap">
            <Calendar size={16} />
            Date Range
          </button>
        </div>
      </section>

      <div className="space-y-10">
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-20 opacity-50">
            <p className="text-lg font-headline">No transactions found</p>
            <p className="text-sm">Start by adding your first expense!</p>
          </div>
        ) : (
          <section>
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-xl font-bold tracking-tight text-on-surface">Recent</h2>
              <div className="h-[2px] flex-grow bg-surface-container-highest rounded-full opacity-40"></div>
            </div>
            <div className="space-y-4">
              {filteredTransactions.map((t) => (
                <ExpenseItem 
                  key={t.id}
                  title={t.description}
                  subtitle={t.category}
                  amount={t.type === 'expense' ? -t.amount : t.amount}
                  icon={getIcon(t.category)}
                  time={new Date(t.date).toLocaleDateString()}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </motion.div>
  );
}
