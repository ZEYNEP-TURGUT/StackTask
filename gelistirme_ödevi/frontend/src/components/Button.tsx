import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  icon?: LucideIcon;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  icon: Icon,
  children,
  className = '',
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    primary: 'bg-gradient-to-r from-primary-500 to-primary-600 text-white px-6 py-2.5 shadow-soft hover:shadow-soft-lg hover:scale-105 active:scale-95',
    secondary: 'bg-white text-gray-700 border border-gray-200 px-6 py-2.5 shadow-sm hover:shadow-soft hover:scale-105 active:scale-95',
    danger: 'bg-red-500 text-white px-6 py-2.5 shadow-soft hover:shadow-soft-lg hover:scale-105 active:scale-95 hover:bg-red-600',
    ghost: 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-4 py-2',
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {Icon && <Icon size={18} />}
      {children}
    </button>
  );
};
