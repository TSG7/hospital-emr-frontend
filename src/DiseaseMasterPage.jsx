import React, { useState } from 'react';
import { Plus, Layers, Building2, Save, Download, Stethoscope } from 'lucide-react';
import { initialMastersData } from './data/initialData';
import { DiseaseCard } from './components/DiseaseCard';

export default function DiseaseMasterPage() {
  const [mastersData, setMastersData] = useState(initialMastersData);
  const [selectedMaster, setSelectedMaster] = useState('Orthopedic');

  const currentDiseases = mastersData[selectedMaster] || [];

  const handleUpdateDisease = (updatedDisease) => {
    setMastersData((prev) => ({
      ...prev,
      [selectedMaster]: prev[selectedMaster].map((d) => d.id === updatedDisease.id ? updatedDisease : d)
    }));
  };

  const handleDeleteDisease = (id) => {
    if (window.confirm('Delete this Disease Master card?')) {
      setMastersData((prev) => ({
        ...prev,
        [selectedMaster]: prev[selectedMaster].filter((d) => d.id !== id)
      }));
    }
  };

  const handleAddDisease = () => {
    const newDisease = {
      id: `dis_${Date.now()}`,
      name: `New ${selectedMaster} Condition`,
      isExpanded: true,
      chiefComplaints: '',
      associatedSymptoms: '',
      hpi: [],
      pastHistory: [],
      generalExam: [],
      localExam: [],
      investigations: [],
      additionalAssessment: '',
      diagnosis: '',
      treatmentPlan: '',
      medicines: []
    };

    setMastersData((prev) => ({
      ...prev,
      [selectedMaster]: [newDisease, ...(prev[selectedMaster] || [])]
    }));
  };

  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(mastersData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `${selectedMaster}_DiseaseMaster.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-800">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-slate-900 text-lg">Hospital EMR Dashboard</h1>
              <span className="text-xs text-slate-500">Disease Master Configurator</span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button onClick={handleExportJSON} className="inline-flex items-center px-3 py-1.5 border border-slate-300 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50">
              <Download className="w-3.5 h-3.5 mr-1" /> Export JSON
            </button>
            <button onClick={() => alert('Changes saved locally!')} className="inline-flex items-center px-3 py-1.5 bg-emerald-600 text-white text-xs font-semibold rounded-lg hover:bg-emerald-700">
              <Save className="w-3.5 h-3.5 mr-1" /> Save
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase">
              <Building2 className="w-4 h-4" />
              <span>Department Specialty</span>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900">Disease Master Configuration</h2>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={selectedMaster}
              onChange={(e) => setSelectedMaster(e.target.value)}
              className="bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold rounded-xl px-4 py-2.5"
            >
              {Object.keys(mastersData).map((master) => (
                <option key={master} value={master}>▼ {master}</option>
              ))}
            </select>

            <button
              onClick={handleAddDisease}
              className="inline-flex items-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl"
            >
              <Plus className="w-4 h-4 mr-1" /> Add Disease
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {currentDiseases.map((disease) => (
            <DiseaseCard
              key={disease.id}
              disease={disease}
              onUpdate={handleUpdateDisease}
              onDelete={handleDeleteDisease}
            />
          ))}
        </div>
      </main>
    </div>
  );
}