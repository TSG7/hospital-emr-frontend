import React from 'react';

export const TextSection = ({ value, onChange, placeholder, rows = 3 }) => {
  return (
    <div>
      <textarea
        rows={rows}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-slate-700 text-sm transition-all resize-y"
      />
    </div>
  );
};