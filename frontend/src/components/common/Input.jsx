import React from 'react';
import { twMerge } from 'tailwind-merge';

const Input = ({ label, icon: Icon, placeholder, type = 'text', value, onChange, className }) => {
  return (
    <div className={twMerge("flex flex-col gap-2 w-full", className)}>
      {label && <label className="text-slate-600 text-sm font-semibold ml-1">{label}</label>}
      <div className="relative group">
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
            <Icon size={18} />
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={twMerge(
            "w-full py-3 bg-white rounded-xl border border-slate-300 outline-none transition-all focus:border-primary",
            Icon ? "pl-12" : "pl-4",
            "pr-4 text-slate-800 placeholder:text-slate-400"
          )}
        />
      </div>
    </div>
  );
};

export default Input;
