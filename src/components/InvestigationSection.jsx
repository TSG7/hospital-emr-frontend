import React, { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';

export const InvestigationSection = ({ investigations = [], onChange }) => {
  const [typeName, setTypeName] = useState('');

  const addType = () => {
    if (!typeName.trim()) return;
    onChange([...investigations, { id: `inv_${Date.now()}`, type: typeName.trim(), tests: [] }]);
    setTypeName('');
  };

  const deleteType = (id) => onChange(investigations.filter((inv) => inv.id !== id));

  const addTest = (typeId, test) => {
    if (!test.trim()) return;
    onChange(investigations.map((inv) => inv.id === typeId ? { ...inv, tests: [...inv.tests, test.trim()] } : inv));
  };

  const deleteTest = (typeId, testIdx) => {
    onChange(investigations.map((inv) => inv.id === typeId ? { ...inv, tests: inv.tests.filter((_, idx) => idx !== testIdx) } : inv));
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 p-3 bg-slate-50 border border-slate-200 rounded-lg">
        <input type="text" value={typeName} onChange={(e) => setTypeName(e.target.value)} placeholder="New Test Block..." className="flex-1 px-3 py-1.5 border border-slate-200 rounded-md text-sm outline-none" />
        <button onClick={addType} className="px-3 py-1.5 bg-blue-600 text-white rounded-md text-sm font-medium flex items-center gap-1"><Plus className="w-4 h-4" /> Add Test Block</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {investigations.map((inv) => (
          <div key={inv.id} className="p-4 border border-slate-200 rounded-xl bg-white space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h4 className="font-semibold text-slate-800 text-sm">{inv.type}</h4>
              <button onClick={() => deleteType(inv.id)} className="text-slate-400 hover:text-rose-600"><Trash2 className="w-4 h-4" /></button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {inv.tests.map((test, idx) => (
                <span key={idx} className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 border border-slate-200 text-slate-700 text-xs rounded-md">
                  {test}
                  <button onClick={() => deleteTest(inv.id, idx)} className="hover:text-rose-600"><X className="w-3 h-3" /></button>
                </span>
              ))}
            </div>

            <AddTestInput onAdd={(t) => addTest(inv.id, t)} />
          </div>
        ))}
      </div>
    </div>
  );
};

const AddTestInput = ({ onAdd }) => {
  const [val, setVal] = useState('');
  return (
    <div className="flex gap-1.5 pt-1">
      <input type="text" value={val} onChange={(e) => setVal(e.target.value)} placeholder="Add test..." className="flex-1 px-2.5 py-1 text-xs border border-slate-200 rounded outline-none" />
      <button onClick={() => { if (val.trim()) { onAdd(val); setVal(''); } }} className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs rounded font-medium">+ Test</button>
    </div>
  );
};