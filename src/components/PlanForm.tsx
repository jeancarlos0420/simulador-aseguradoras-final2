
import React, { useEffect, useState } from 'react';
import { Plan } from '../types/insurance';
import { useInsuranceData } from '../hooks/useInsuranceData';

export default function PlanForm({initial, onSaved}:{initial?:Plan; onSaved?:()=>void}){
  const { insurers, createPlan, updatePlan } = useInsuranceData();
  const [insurerId, setInsurerId] = useState(insurers[0]?.id || '');
  const [name,setName]=useState(initial?.name||'');
  const [desc,setDesc]=useState(initial?.description||'');
  const [rule,setRule]=useState(initial?.rule||'base=300000;tasa=0.015;imp=0.19;total=base+(vehicleValue*tasa);total=Math.round(total*(1+imp));');
  const [ded,setDed]=useState(initial?.deductible||'2% suma asegurada');
  useEffect(()=>{ if(initial){ setInsurerId(initial.insurerId); setName(initial.name); setDesc(initial.description||''); setRule(initial.rule); setDed(initial.deductible||'') } },[initial?.id]);
  const submit = (e:React.FormEvent)=>{ e.preventDefault(); const payload = { insurerId, name, description: desc, rule, deductible: ded, coverages: [{name:'Daños a terceros'}] }; if(initial) updatePlan(initial.id, payload); else createPlan(payload); onSaved && onSaved(); setName(''); }
  return (
    <form className="card" onSubmit={submit} style={{display:'grid',gap:8}}>
      <label>Aseguradora</label>
      <select value={insurerId} onChange={e=>setInsurerId(e.target.value)} className="input">{insurers.map(i=> <option key={i.id} value={i.id}>{i.name}</option>)}</select>
      <label>Nombre</label>
      <input className="input" value={name} onChange={e=>setName(e.target.value)} required/>
      <label>Descripción</label>
      <input className="input" value={desc} onChange={e=>setDesc(e.target.value)} />
      <label>Regla</label>
      <textarea className="input" rows={4} value={rule} onChange={e=>setRule(e.target.value)} />
      <label>Deducible</label>
      <input className="input" value={ded} onChange={e=>setDed(e.target.value)} />
      <div style={{display:'flex',justifyContent:'flex-end'}}><button className="btn" type="submit">Guardar Plan</button></div>
    </form>
  )
}
