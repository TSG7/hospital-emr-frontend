import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const AccordionSection = ({ icon: Icon, title, badgeCount, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-slate-200 rounded-xl bg-white shadow-xs overflow-hidden transition-all duration-200 hover:border-slate-300">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-slate-50/80 hover:bg-slate-100/80 transition-colors text-left"
      >
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
            <Icon className="w-5 h-5" />
          </div>
          <span className="font-semibold text-slate-800 text-base">{title}</span>
          {badgeCount !== undefined && badgeCount > 0 && (
            <span className="px-2 py-0.5 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">
              {badgeCount}
            </span>
          )}
        </div>
        <div className="text-slate-400 hover:text-slate-600">
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>

      {isOpen && <div className="p-4 border-t border-slate-100 bg-white">{children}</div>}
    </div>
  );
};