import React from 'react';
import { Card, TagChip, ExpenseItem } from '../components/UI';
import { TrendingUp, Coffee, Train, ShoppingCart, Dumbbell, Play, Plus } from 'lucide-react';
import { motion } from 'motion/react';

export function HomeScreen({ onAddClick }: { onAddClick: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-6 space-y-8 max-w-2xl mx-auto mt-4 pb-32"
    >
      <section className="space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-medium text-secondary tracking-widest uppercase opacity-70">Total Balance</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight font-headline text-primary">$12,450.80</span>
            <span className="text-on-secondary-container text-sm font-medium">+2.4%</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Card variant="low" className="col-span-2 flex flex-col justify-between min-h-[160px] relative overflow-hidden">
            <div className="z-10">
              <p className="text-sm font-medium text-secondary">This month</p>
              <p className="text-3xl font-extrabold font-headline text-on-surface mt-1">$3,842.00</p>
            </div>
            <div className="z-10 mt-4 flex items-center gap-2 text-on-primary text-sm font-bold bg-primary px-3 py-1 rounded-full w-fit">
              <TrendingUp size={18} />
              <span>Tracked</span>
            </div>
            <div className="absolute right-[-5%] bottom-[-10%] opacity-5">
              <TrendingUp size={140} />
            </div>
          </Card>
          
          <Card variant="lowest" className="p-5">
            <p className="text-xs font-medium text-secondary">Today</p>
            <p className="text-xl font-bold font-headline text-on-surface mt-1">$42.50</p>
          </Card>
          
          <Card variant="lowest" className="p-5">
            <p className="text-xs font-medium text-secondary">This week</p>
            <p className="text-xl font-bold font-headline text-on-surface mt-1">$892.15</p>
          </Card>
        </div>
      </section>

      <section className="bg-surface-container-low p-6 rounded-xl space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold tracking-tight text-on-surface">Weekly Trend</h2>
          <span className="text-[10px] font-medium text-secondary bg-surface-container-high px-2 py-1 rounded">Last 7 days</span>
        </div>
        <div className="h-32 w-full flex items-end justify-between gap-2 pt-4">
          {[40, 65, 35, 90, 55, 45, 75].map((height, i) => (
            <div 
              key={i}
              className={cn(
                "w-full rounded-t-lg transition-all duration-500",
                i === 3 ? "bg-primary" : "bg-secondary-container"
              )}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <div className="flex justify-between text-[10px] text-secondary font-medium px-1">
          {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(day => <span key={day}>{day}</span>)}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-bold tracking-tight text-on-surface">Top Tags</h2>
        <div className="flex flex-wrap gap-2">
          <TagChip icon={<Coffee size={18} />}>Food</TagChip>
          <TagChip icon={<Plus size={18} />}>Travel</TagChip>
          <TagChip icon={<ShoppingCart size={18} />}>Shopping</TagChip>
          <TagChip className="bg-tertiary-fixed text-on-tertiary-fixed" icon={<Play size={18} />}>Entertainment</TagChip>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold tracking-tight text-on-surface">Recent Expenses</h2>
          <button className="text-primary text-xs font-semibold">View All</button>
        </div>
        <div className="space-y-4">
          <ExpenseItem 
            title="Artisan Roast Coffee" 
            subtitle="Food & Drinks" 
            time="2h ago" 
            amount={-6.50} 
            icon={<Coffee size={24} />} 
          />
          <ExpenseItem 
            title="Transit Pass Reload" 
            subtitle="Travel" 
            time="5h ago" 
            amount={-35.00} 
            icon={<Train size={24} />} 
          />
          <ExpenseItem 
            title="Whole Foods Market" 
            subtitle="Groceries" 
            time="Yesterday" 
            amount={-112.40} 
            icon={<ShoppingCart size={24} />} 
          />
          <ExpenseItem 
            title="Monthly Gym Membership" 
            subtitle="Health" 
            time="Yesterday" 
            amount={-85.00} 
            icon={<Dumbbell size={24} />} 
          />
        </div>
      </section>

      <button 
        onClick={onAddClick}
        className="fixed bottom-28 right-6 w-16 h-16 primary-gradient text-on-primary rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-transform z-[60]"
      >
        <Plus size={32} />
      </button>
    </motion.div>
  );
}

import { cn } from '../lib/utils';
