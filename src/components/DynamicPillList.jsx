import React, { useState } from 'react';
import { Plus, X, Edit2, Check } from 'lucide-react';

export const DynamicPillList = ({ items = [], onAdd, onDelete, onEdit, placeholder = "Add item..." }) => {
  const [newItem, setNewItem] = useState('');
  const [editingIndex, setEditingIndex] = useState(null);
  const [editValue, setEditValue] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    onAdd(newItem.trim());
    setNewItem('');
  };

  const startEdit = (index, val) => {
    setEditingIndex(index);
    setEditValue(val);
  };

  const saveEdit = (index) => {
    if (editValue.trim()) {
      onEdit(index, editValue.trim());
    }
    setEditingIndex(null);
  };

  return (
    <div className="space-y-3">
      <form onSubmit={handleAdd} className="flex items-center gap-2 max-w-md">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder={placeholder}
          className="flex-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4 mr-1" /> Add
        </button>
      </form>

      <div className="flex flex-wrap gap-2">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="group flex items-center gap-1.5 px-3 py-1 bg-slate-100 hover:bg-blue-50/60 border border-slate-200 rounded-full text-xs text-slate-700 font-medium transition-all"
          >
            {editingIndex === idx ? (
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="w-24 px-1 py-0.5 bg-white border border-blue-400 rounded text-xs outline-none"
                  autoFocus
                />
                <button onClick={() => saveEdit(idx)} className="text-emerald-600 hover:text-emerald-700">
                  <Check className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <>
                <span>{item}</span>
                <button
                  onClick={() => startEdit(idx, item)}
                  className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-blue-600 transition-opacity"
                >
                  <Edit2 className="w-3 h-3" />
                </button>
                <button
                  onClick={() => onDelete(idx)}
                  className="text-slate-400 hover:text-rose-600 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        ))}
        {items.length === 0 && <span className="text-xs text-slate-400 italic">No items added.</span>}
      </div>
    </div>
  );
};