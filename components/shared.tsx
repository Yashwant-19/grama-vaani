import React, { type ReactNode } from 'react';
import { IssueStatus } from '../types';

interface CardProps {
  className?: string;
  // FIX: Added 'children' property to allow the Card component to accept child elements.
  children: ReactNode;
}

// FIX: Refactor Card to use React.FC to correctly handle children and other React props like `key`.
export const Card: React.FC<CardProps> = ({ children, className = '' }) => (
  <div className={`bg-white rounded-xl shadow-md overflow-hidden p-6 transition-transform duration-300 hover:shadow-lg hover:-translate-y-1 ${className}`}>
    {children}
  </div>
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
};

export const Button = ({ children, variant = 'primary', className = '', ...props }: ButtonProps) => {
  const baseClasses = 'px-4 py-2 rounded-lg font-semibold transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';
  const variantClasses = {
    primary: 'bg-brand-green text-white hover:bg-brand-green-dark focus:ring-brand-green',
    secondary: 'bg-brand-yellow text-brand-brown hover:bg-amber-400 focus:ring-brand-yellow',
    ghost: 'bg-transparent text-gray-700 hover:bg-gray-200 focus:ring-gray-400',
  };
  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

interface BadgeProps {
  status: IssueStatus;
}

export const StatusBadge = ({ status }: BadgeProps) => {
  const badgeColors: Record<IssueStatus, string> = {
    [IssueStatus.PENDING]: 'bg-red-100 text-red-800',
    [IssueStatus.IN_PROGRESS]: 'bg-yellow-100 text-yellow-800',
    [IssueStatus.RESOLVED]: 'bg-green-100 text-green-800',
  };
  return (
    <span className={`px-3 py-1 text-sm font-medium rounded-full ${badgeColors[status]}`}>
      {status}
    </span>
  );
};