import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

export const MedicineTable = ({ medicines = [], onChange }) => {
  const [newMed, setNewMed] = useState({
    name: '',
    dosage: '1 Tablet',
    frequency: 'BD',
    duration: '5 Days',
    instructions: 'After Food'
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newMed.name.trim()) return;
    onChange([...medicines, { ...newMed, id: `med_${Date.now()}` }]);
    setNewMed({ name: '', dosage: '1 Tablet', frequency: 'BD', duration: '5 Days', instructions: 'After Food' });
  };

  const handleDelete = (id) => onChange(medicines.filter((m) => m.id !== id));

  return (
    <div className="space-y-4">
      <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-2 p-3 bg-slate-50 border border-slate-200 rounded-lg">
        <input type="text" value={newMed.name} onChange={(e) => setNewMed({ ...newMed, name: e.target.value })} placeholder="Medicine Name" className="px-3 py-1.5 border border-slate-200 rounded text-xs outline-none md:col-span-2" />
        <input type="text" value={newMed.dosage} onChange={(e) => setNewMed({ ...newMed, dosage: e.target.value })} placeholder="Dosage" className="px-2 py-1.5 border border-slate-200 rounded text-xs outline-none" />
        <select value={newMed.frequency} onChange={(e) => setNewMed({ ...newMed, frequency: e.target.value })} className="px-2 py-1.5 border border-slate-200 rounded text-xs outline-none bg-white">
          <option value="OD">OD</option>
          <option value="BD">BD</option>
          <option value="TDS">TDS</option>
          <option value="QID">QID</option>
        </select>
        <input type="text" value={newMed.duration} onChange={(e) => setNewMed({ ...newMed, duration: e.target.value })} placeholder="Duration" className="px-2 py-1.5 border border-slate-200 rounded text-xs outline-none" />
        <button type="submit" className="px-3 py-1.5 bg-blue-600 text-white rounded text-xs font-semibold flex items-center justify-center gap-1"><Plus className="w-3.5 h-3.5" /> Add</button>
      </form>

      <div className="overflow-x-auto border border-slate-200 rounded-lg">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200">
              <th className="p-2.5 font-semibold">Medicine Name</th>
              <th className="p-2.5 font-semibold">Dosage</th>
              <th className="p-2.5 font-semibold">Frequency</th>
              <th className="p-2.5 font-semibold">Duration</th>
              <th className="p-2.5 font-semibold">Instructions</th>
              <th className="p-2.5 font-semibold text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {medicines.map((med) => (
              <tr key={med.id}>
                <td className="p-2.5 font-medium">{med.name}</td>
                <td className="p-2.5">{med.dosage}</td>
                <td className="p-2.5"><span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded font-semibold text-[11px]">{med.frequency}</span></td>
                <td className="p-2.5">{med.duration}</td>
                <td className="p-2.5">{med.instructions}</td>
                <td className="p-2.5 text-center">
                  <button onClick={() => handleDelete(med.id)} className="text-slate-400 hover:text-rose-600"><Trash2 className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
            {medicines.length === 0 && (
              <tr><td colSpan={6} className="p-4 text-center text-slate-400 italic">No medications added.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};