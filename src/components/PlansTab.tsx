
import React, { useState } from 'react';
import { useInsuranceData } from '../hooks/useInsuranceData';
import PlanForm from './PlanForm';
import PlanCard from './PlanCard';

export default function PlansTab(){
  const { plans, insurers, deletePlan } = useInsuranceData();
  const [editing, setEditing] = useState<any>(null);
  return (
    <div className="grid cols-2">
      <div>
        <PlanForm initial={editing} onSaved={()=>setEditing(null)} />
      </div>
      <div className="grid">
        {insurers.map(ins => (
          <div key={ins.id} className="card">
            <div className="kicker">{ins.name}</div>
            <div style={{marginTop:8}}>
              {plans.filter(p=>p.insurerId===ins.id).map(p=> <PlanCard key={p.id} plan={p} insurerName={ins.name} onEdit={()=>setEditing(p)} onDelete={()=>deletePlan(p.id)} />)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
