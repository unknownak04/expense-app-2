import React from 'react';
import { cn } from '../lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'low' | 'lowest' | 'high' | 'highest' | 'primary';
  key?: string | number;
}

export function Card({ children, className, variant = 'default' }: CardProps) {
  const variants = {
    default: 'bg-surface-container-low',
    low: 'bg-surface-container-low',
    lowest: 'bg-surface-container-lowest shadow-[0px_4px_20px_rgba(25,28,30,0.04)]',
    high: 'bg-surface-container-high',
    highest: 'bg-surface-container-highest',
    primary: 'primary-gradient text-on-primary',
  };

  return (
    <div className={cn('rounded-xl p-6 transition-all', variants[variant], className)}>
      {children}
    </div>
  );
}

interface TagChipProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
  key?: string | number;
}

export function TagChip({ children, icon, active, onClick, className }: TagChipProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all active:scale-95',
        active 
          ? 'bg-primary text-on-primary' 
          : 'bg-secondary-container text-on-secondary-container hover:bg-surface-container-highest',
        className
      )}
    >
      {icon}
      <span>{children}</span>
    </button>
  );
}

interface ExpenseItemProps {
  title: string;
  subtitle: string;
  amount: number;
  icon: React.ReactNode;
  time?: string;
  className?: string;
  key?: string | number;
}

export function ExpenseItem({ title, subtitle, amount, icon, time, className }: ExpenseItemProps) {
  return (
    <div className={cn('flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl hover:bg-surface-container transition-colors', className)}>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-surface-container-low rounded-full flex items-center justify-center text-primary">
          {icon}
        </div>
        <div>
          <p className="font-semibold text-on-surface">{title}</p>
          <p className="text-sm text-secondary">{subtitle} {time && `• ${time}`}</p>
        </div>
      </div>
      <p className={cn('font-bold', amount < 0 ? 'text-on-surface' : 'text-primary')}>
        {amount < 0 ? '-' : '+'}${Math.abs(amount).toFixed(2)}
      </p>
    </div>
  );
}
