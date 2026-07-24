import React, { useState } from 'react';
import { Plus, Trash2, X, Edit2, Check } from 'lucide-react';

export const HPISection = ({ hpiList = [], onChange }) => {
  const [newTypeName, setNewTypeName] = useState('');
  const [editingTypeId, setEditingTypeId] = useState(null);
  const [editTypeName, setEditTypeName] = useState('');

  const addType = () => {
    if (!newTypeName.trim()) return;
    const newItem = { id: `hpi_${Date.now()}`, type: newTypeName.trim(), values: [] };
    onChange([...hpiList, newItem]);
    setNewTypeName('');
  };

  const deleteType = (id) => onChange(hpiList.filter((item) => item.id !== id));

  const saveTypeName = (id) => {
    onChange(hpiList.map((item) => (item.id === id ? { ...item, type: editTypeName } : item)));
    setEditingTypeId(null);
  };

  const addValueToType = (typeId, val) => {
    if (!val.trim()) return;
    onChange(hpiList.map((item) => item.id === typeId ? { ...item, values: [...item.values, val.trim()] } : item));
  };

  const deleteValueFromType = (typeId, valIdx) => {
    onChange(hpiList.map((item) => item.id === typeId ? { ...item, values: item.values.filter((_, idx) => idx !== valIdx) } : item));
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-lg">
        <input
          type="text"
          value={newTypeName}
          onChange={(e) => setNewTypeName(e.target.value)}
          placeholder="New HPI Category (e.g. Pain Location)..."
          className="flex-1 px-3 py-1.5 border border-slate-200 rounded-md text-sm outline-none"
        />
        <button onClick={addType} type="button" className="px-3 py-1.5 bg-blue-600 text-white rounded-md text-sm font-medium flex items-center gap-1">
          <Plus className="w-4 h-4" /> Add Type
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {hpiList.map((hpi) => (
          <div key={hpi.id} className="p-4 border border-slate-200 rounded-xl bg-white space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              {editingTypeId === hpi.id ? (
                <div className="flex items-center gap-1">
                  <input
                    type="text"
                    value={editTypeName}
                    onChange={(e) => setEditTypeName(e.target.value)}
                    className="px-2 py-0.5 border border-blue-400 rounded text-sm font-semibold"
                  />
                  <button onClick={() => saveTypeName(hpi.id)} className="text-emerald-600"><Check className="w-4 h-4" /></button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-slate-800 text-sm">{hpi.type}</h4>
                  <button onClick={() => { setEditingTypeId(hpi.id); setEditTypeName(hpi.type); }} className="text-slate-400 hover:text-blue-600">
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
              <button onClick={() => deleteType(hpi.id)} className="text-slate-400 hover:text-rose-600"><Trash2 className="w-4 h-4" /></button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {hpi.values.map((val, idx) => (
                <span key={idx} className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 text-slate-700 border border-slate-200 rounded-md text-xs">
                  {val}
                  <button onClick={() => deleteValueFromType(hpi.id, idx)} className="text-slate-400 hover:text-rose-600"><X className="w-3 h-3" /></button>
                </span>
              ))}
            </div>

            <AddValueInput onAdd={(val) => addValueToType(hpi.id, val)} />
          </div>
        ))}
      </div>
    </div>
  );
};

const AddValueInput = ({ onAdd }) => {
  const [val, setVal] = useState('');
  const handleAdd = () => { if (val.trim()) { onAdd(val); setVal(''); } };
  return (
    <div className="flex items-center gap-1.5 pt-1">
      <input type="text" value={val} onChange={(e) => setVal(e.target.value)} placeholder="Add value..." onKeyDown={(e) => e.key === 'Enter' && handleAdd()} className="flex-1 px-2.5 py-1 border border-slate-200 rounded text-xs outline-none" />
      <button type="button" onClick={handleAdd} className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded text-xs font-medium">+ Value</button>
    </div>
  );
};