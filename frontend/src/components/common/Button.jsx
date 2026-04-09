import React from 'react';
import { twMerge } from 'tailwind-merge';

const Button = ({ children, onClick, className, variant = 'primary', type = 'button' }) => {
  const variants = {
    primary: 'bg-primary text-white hover:bg-[#172c68] shadow-md',
    secondary: 'bg-secondary text-white hover:bg-[#8a3f06] shadow-md',
    outline: 'border border-primary text-primary hover:bg-primary hover:text-white',
    ghost: 'text-slate-700 hover:bg-slate-100',
    accent: 'bg-secondary text-white hover:bg-[#8a3f06]',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={twMerge(
        'px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 active:scale-95 flex items-center justify-center gap-2',
        variants[variant],
        className
      )}
    >
      {children}
    </button>
  );
};

export default Button;
