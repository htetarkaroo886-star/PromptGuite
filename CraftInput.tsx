
import React from 'react';

interface CraftInputProps {
  label: string;
  burmeseLabel: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
  icon: React.ReactNode;
}

const CraftInput: React.FC<CraftInputProps> = ({ 
  label, 
  burmeseLabel, 
  placeholder, 
  value, 
  onChange,
  icon 
}) => {
  return (
    <div className="flex flex-col space-y-1.5 group">
      <div className="flex items-center space-x-2 text-slate-500 group-focus-within:text-blue-600 transition-colors">
        <div className="w-4 h-4">{icon}</div>
        <label className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
          {label} <span className="text-[10px] font-normal opacity-60">({burmeseLabel})</span>
        </label>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={2}
        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all resize-none placeholder:text-slate-300"
      />
    </div>
  );
};

export default CraftInput;
