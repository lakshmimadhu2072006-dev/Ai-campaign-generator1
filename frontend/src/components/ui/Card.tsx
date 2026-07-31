import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, glass = true, className, ...props }) => {
  return (
    <div
      className={twMerge(
        clsx(
          'rounded-2xl transition-all duration-200 p-6',
          glass
            ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 shadow-card dark:shadow-card-dark'
            : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm',
          className
        )
      )}
      {...props}
    >
      {children}
    </div>
  );
};
