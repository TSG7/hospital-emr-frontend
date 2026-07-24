import React, { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';

export const LocalExamSection = ({ localExamList = [], onChange }) => {
  const [newTypeName, setNewTypeName] = useState('');

  const addType = () => {
    if (!newTypeName.trim()) return;
    onChange([...localExamList, { id: `le_${Date.now()}`, type: newTypeName.trim(), items: [] }]);
    setNewTypeName('');
  };

  const deleteType = (typeId) => onChange(localExamList.filter((t) => t.id !== typeId));

  const addObservation = (typeId, obsName) => {
    if (!obsName.trim()) return;
    onChange(localExamList.map((b) => b.id === typeId ? { ...b, items: [...b.items, { id: `obs_${Date.now()}`, observation: obsName.trim(), values: ['Present', 'Absent'] }] } : b));
  };

  const deleteObservation = (typeId, obsId) => {
    onChange(localExamList.map((b) => b.id === typeId ? { ...b, items: b.items.filter((obs) => obs.id !== obsId) } : b));
  };

  const addValToObs = (typeId, obsId, val) => {
    if (!val.trim()) return;
    onChange(localExamList.map((b) => b.id === typeId ? { ...b, items: b.items.map((o) => o.id === obsId ? { ...o, values: [...o.values, val.trim()] } : o) } : b));
  };

  const deleteValFromObs = (typeId, obsId, valIdx) => {
    onChange(localExamList.map((b) => b.id === typeId ? { ...b, items: b.items.map((o) => o.id === obsId ? { ...o, values: o.values.filter((_, idx) => idx !== valIdx) } : o) } : b));
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 p-3 bg-slate-50 border border-slate-200 rounded-lg">
        <input type="text" value={newTypeName} onChange={(e) => setNewTypeName(e.target.value)} placeholder="New Block (Inspection, Palpation)..." className="flex-1 px-3 py-1.5 border border-slate-200 rounded-md text-sm outline-none" />
        <button onClick={addType} className="px-3 py-1.5 bg-blue-600 text-white rounded-md text-sm font-medium flex items-center gap-1"><Plus className="w-4 h-4" /> Add Block</button>
      </div>

      <div className="space-y-4">
        {localExamList.map((block) => (
          <div key={block.id} className="border border-slate-200 rounded-xl bg-white p-4 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h4 className="font-bold text-slate-800 text-sm uppercase">{block.type}</h4>
              <button onClick={() => deleteType(block.id)} className="text-slate-400 hover:text-rose-600 text-xs flex items-center gap-1"><Trash2 className="w-4 h-4" /> Delete Block</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {block.items.map((obs) => (
                <div key={obs.id} className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-700 text-xs">{obs.observation}</span>
                    <button onClick={() => deleteObservation(block.id, obs.id)} className="text-slate-400 hover:text-rose-500"><X className="w-3.5 h-3.5" /></button>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {obs.values.map((v, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-slate-200 rounded text-[11px] text-slate-600">
                        {v}
                        <button onClick={() => deleteValFromObs(block.id, obs.id, idx)} className="hover:text-rose-500"><X className="w-3 h-3" /></button>
                      </span>
                    ))}
                  </div>
                  <AddMiniValue onAdd={(v) => addValToObs(block.id, obs.id, v)} />
                </div>
              ))}
            </div>

            <AddObservationInput onAdd={(obs) => addObservation(block.id, obs)} />
          </div>
        ))}
      </div>
    </div>
  );
};

const AddObservationInput = ({ onAdd }) => {
  const [val, setVal] = useState('');
  return (
    <div className="flex gap-2 max-w-sm pt-2">
      <input type="text" value={val} onChange={(e) => setVal(e.target.value)} placeholder="New Observation..." className="flex-1 px-2.5 py-1 text-xs border border-slate-200 rounded outline-none" />
      <button onClick={() => { if (val.trim()) { onAdd(val); setVal(''); } }} className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded">+ Observation</button>
    </div>
  );
};

const AddMiniValue = ({ onAdd }) => {
  const [v, setV] = useState('');
  return (
    <div className="flex gap-1 pt-1">
      <input type="text" value={v} onChange={(e) => setV(e.target.value)} placeholder="Add..." className="flex-1 px-2 py-0.5 text-[11px] border border-slate-200 rounded outline-none" />
      <button onClick={() => { if (v.trim()) { onAdd(v); setV(''); } }} className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[11px] rounded font-medium">+</button>
    </div>
  );
};