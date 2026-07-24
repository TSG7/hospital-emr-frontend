import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Trash2, Edit2, Check, Stethoscope, Activity, Clock, History, HeartPulse, Eye, FlaskConical, Edit3, FileSpreadsheet, Clipboard, Pill } from 'lucide-react';
import { AccordionSection } from './AccordionSection';
import { TextSection } from './TextSection';
import { DynamicPillList } from './DynamicPillList';
import { HPISection } from './HPISection';
import { LocalExamSection } from './LocalExamSection';
import { InvestigationSection } from './InvestigationSection';
import { MedicineTable } from './MedicineTable';

export const DiseaseCard = ({ disease, onUpdate, onDelete }) => {
  const [isExpanded, setIsExpanded] = useState(disease.isExpanded ?? true);
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameVal, setNameVal] = useState(disease.name);

  const updateField = (field, value) => onUpdate({ ...disease, [field]: value });

  const handleSaveName = () => {
    if (nameVal.trim()) updateField('name', nameVal.trim());
    setIsEditingName(false);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden mb-6">
      <div className="flex items-center justify-between p-4 bg-slate-900 text-white">
        <div className="flex items-center space-x-3">
          <button onClick={() => setIsExpanded(!isExpanded)} className="p-1 rounded hover:bg-slate-700 text-slate-300">
            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>

          {isEditingName ? (
            <div className="flex items-center gap-2">
              <input type="text" value={nameVal} onChange={(e) => setNameVal(e.target.value)} className="px-2 py-1 bg-slate-800 border border-blue-400 rounded text-white font-semibold" autoFocus />
              <button onClick={handleSaveName} className="text-emerald-400"><Check className="w-5 h-5" /></button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-lg text-white">{disease.name}</h3>
              <button onClick={() => setIsEditingName(true)} className="text-slate-400 hover:text-white"><Edit2 className="w-4 h-4" /></button>
            </div>
          )}
        </div>

        <button onClick={() => onDelete(disease.id)} className="p-2 text-rose-400 hover:text-rose-200 hover:bg-rose-500/20 rounded-lg">
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      {isExpanded && (
        <div className="p-4 sm:p-6 space-y-4 bg-slate-50/50">
          <AccordionSection icon={Stethoscope} title="1. Chief Complaints" defaultOpen={true}>
            <TextSection value={disease.chiefComplaints} onChange={(val) => updateField('chiefComplaints', val)} placeholder="e.g. Pain in Right Knee..." />
          </AccordionSection>

          <AccordionSection icon={Activity} title="2. Associated Symptoms">
            <TextSection value={disease.associatedSymptoms} onChange={(val) => updateField('associatedSymptoms', val)} placeholder="Associated symptoms..." />
          </AccordionSection>

          <AccordionSection icon={Clock} title="3. History of Present Illness (HPI)" badgeCount={disease.hpi?.length}>
            <HPISection hpiList={disease.hpi || []} onChange={(newList) => updateField('hpi', newList)} />
          </AccordionSection>

          <AccordionSection icon={History} title="4. Past History" badgeCount={disease.pastHistory?.length}>
            <DynamicPillList items={disease.pastHistory || []} onAdd={(item) => updateField('pastHistory', [...(disease.pastHistory || []), item])} onDelete={(idx) => updateField('pastHistory', disease.pastHistory.filter((_, i) => i !== idx))} onEdit={(idx, val) => updateField('pastHistory', disease.pastHistory.map((item, i) => i === idx ? val : item))} />
          </AccordionSection>

          <AccordionSection icon={HeartPulse} title="5. General Examination (Vitals)" badgeCount={disease.generalExam?.length}>
            <DynamicPillList items={disease.generalExam || []} onAdd={(item) => updateField('generalExam', [...(disease.generalExam || []), item])} onDelete={(idx) => updateField('generalExam', disease.generalExam.filter((_, i) => i !== idx))} onEdit={(idx, val) => updateField('generalExam', disease.generalExam.map((item, i) => i === idx ? val : item))} />
          </AccordionSection>

          <AccordionSection icon={Eye} title="6. Local Examination" badgeCount={disease.localExam?.length}>
            <LocalExamSection localExamList={disease.localExam || []} onChange={(newList) => updateField('localExam', newList)} />
          </AccordionSection>

          <AccordionSection icon={FlaskConical} title="7. Investigation & Tests" badgeCount={disease.investigations?.length}>
            <InvestigationSection investigations={disease.investigations || []} onChange={(newList) => updateField('investigations', newList)} />
          </AccordionSection>

          <AccordionSection icon={Edit3} title="8. Additional Observation / Assessment">
            <TextSection value={disease.additionalAssessment} onChange={(val) => updateField('additionalAssessment', val)} placeholder="Notes..." />
          </AccordionSection>

          <AccordionSection icon={FileSpreadsheet} title="9. Diagnosis" defaultOpen={true}>
            <TextSection value={disease.diagnosis} onChange={(val) => updateField('diagnosis', val)} placeholder="Diagnosis details..." />
          </AccordionSection>

          <AccordionSection icon={Clipboard} title="10. Treatment Plan">
            <TextSection value={disease.treatmentPlan} onChange={(val) => updateField('treatmentPlan', val)} placeholder="Treatment plan..." />
          </AccordionSection>

          <AccordionSection icon={Pill} title="11. Prescription & Medicines Master" badgeCount={disease.medicines?.length} defaultOpen={true}>
            <MedicineTable medicines={disease.medicines || []} onChange={(newList) => updateField('medicines', newList)} />
          </AccordionSection>
        </div>
      )}
    </div>
  );
};