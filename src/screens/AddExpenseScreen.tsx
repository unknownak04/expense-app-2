import React, { useState } from 'react';
import { X, Calendar, Wallet, PlusCircle, Receipt, Camera, Save, Utensils, Car, ShoppingBag, Zap, HeartPulse } from 'lucide-react';
import { motion } from 'motion/react';
import { TagChip } from '../components/UI';
import { cn } from '../lib/utils';
import { db, auth } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export function AddExpenseScreen({ onClose }: { onClose: () => void }) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [account, setAccount] = useState('Main Savings');
  const [selectedTag, setSelectedTag] = useState('Dining Out');
  const [isSaving, setIsSaving] = useState(false);

  const tags = [
    { name: 'Dining Out', icon: <Utensils size={16} /> },
    { name: 'Transport', icon: <Car size={16} /> },
    { name: 'Shopping', icon: <ShoppingBag size={16} /> },
    { name: 'Utilities', icon: <Zap size={16} /> },
    { name: 'Health', icon: <HeartPulse size={16} /> },
  ];

  const handleSave = async () => {
    if (!amount || isSaving) return;
    
    setIsSaving(true);
    try {
      await addDoc(collection(db, 'transactions'), {
        amount: parseFloat(amount),
        description: description || selectedTag,
        date,
        account,
        category: selectedTag,
        userId: auth.currentUser?.uid,
        createdAt: serverTimestamp(),
        type: 'expense'
      });
      onClose();
    } catch (error) {
      console.error("Error saving transaction:", error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: '100%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '100%' }}
      className="fixed inset-0 z-[100] bg-surface flex flex-col"
    >
      <header className="flex justify-between items-center px-6 py-4 w-full bg-surface">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors">
            <X size={24} className="text-secondary" />
          </button>
          <span className="text-lg font-bold tracking-tighter text-on-surface">Financial Sanctuary</span>
        </div>
        <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container">
          <img src="https://picsum.photos/seed/user/100/100" alt="User" className="w-full h-full object-cover" />
        </div>
      </header>

      <main className="max-w-md mx-auto px-6 pt-8 flex-1 overflow-y-auto pb-32">
        <section className="mb-12 text-center">
          <span className="text-xs font-medium text-secondary mb-2 block tracking-widest uppercase">Expense Amount</span>
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-4xl font-bold text-primary">$</span>
            <input 
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="bg-transparent border-none text-center focus:ring-0 w-full font-extrabold text-[3.5rem] text-on-surface placeholder-surface-container-highest p-0"
              autoFocus
            />
          </div>
        </section>

        <section className="space-y-8">
          <div className="group">
            <label className="block text-xs font-semibold text-secondary mb-2 ml-1">What was this for?</label>
            <div className="bg-surface-container-low rounded-xl px-4 py-3 focus-within:bg-surface-container-lowest focus-within:ring-2 focus-within:ring-primary/10 transition-all">
              <input 
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add a short description..."
                className="w-full bg-transparent border-none p-0 focus:ring-0 text-on-surface placeholder-surface-container-highest"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="group">
              <label className="block text-xs font-semibold text-secondary mb-2 ml-1">Date</label>
              <div className="bg-surface-container-low rounded-xl px-4 py-3 flex items-center gap-3">
                <Calendar size={20} className="text-primary" />
                <input 
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="bg-transparent border-none p-0 focus:ring-0 text-sm font-medium text-on-surface w-full"
                />
              </div>
            </div>
            <div className="group">
              <label className="block text-xs font-semibold text-secondary mb-2 ml-1">Account</label>
              <div className="bg-surface-container-low rounded-xl px-4 py-3 flex items-center gap-3">
                <Wallet size={20} className="text-tertiary" />
                <select 
                  value={account}
                  onChange={(e) => setAccount(e.target.value)}
                  className="bg-transparent border-none p-0 focus:ring-0 text-sm font-medium text-on-surface w-full appearance-none"
                >
                  <option>Main Savings</option>
                  <option>Visa Gold</option>
                  <option>Cash</option>
                </select>
              </div>
            </div>
          </div>

          <div className="group">
            <div className="flex justify-between items-end mb-4 ml-1">
              <label className="block text-xs font-semibold text-secondary">Tags</label>
              <button className="text-xs font-bold text-primary flex items-center gap-1 hover:opacity-80 transition-opacity">
                <PlusCircle size={14} />
                Create New Tag
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <TagChip 
                  key={tag.name}
                  active={selectedTag === tag.name}
                  onClick={() => setSelectedTag(tag.name)}
                  icon={tag.icon}
                >
                  {tag.name}
                </TagChip>
              ))}
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary">
                <Receipt size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-on-surface">Attach Receipt</p>
                <p className="text-xs text-secondary">Optional JPG or PDF</p>
              </div>
            </div>
            <button className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center shadow-sm text-primary">
              <Camera size={20} />
            </button>
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 w-full px-6 pb-8 pt-4 bg-gradient-to-t from-surface via-surface/95 to-transparent z-40">
        <button 
          onClick={handleSave}
          disabled={!amount || isSaving}
          className="w-full h-16 primary-gradient text-on-primary rounded-full font-bold text-lg shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Save size={24} />
          {isSaving ? 'Saving...' : 'Save Transaction'}
        </button>
      </div>
    </motion.div>
  );
}
