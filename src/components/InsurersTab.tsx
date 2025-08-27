
import React, { useState } from 'react';
import { useInsuranceData } from '../hooks/useInsuranceData';
import InsurerForm from './InsurerForm';
import InsurerCard from './InsurerCard';

export default function InsurersTab(){
  const { insurers, createInsurer, updateInsurer, deleteInsurer } = useInsuranceData();
  const [editing, setEditing] = useState<any>(null);
  return (
    <div className="grid cols-2">
      <div>
        <InsurerForm initial={editing} onSave={(data,id)=>{ if(id) updateInsurer(id,data); else createInsurer(data); setEditing(null); }} />
      </div>
      <div className="grid">
        {insurers.map(i=> <InsurerCard key={i.id} insurer={i} onEdit={()=>setEditing(i)} onDelete={()=>deleteInsurer(i.id)} />)}
      </div>
    </div>
  )
}
