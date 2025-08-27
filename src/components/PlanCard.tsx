
import React from 'react';
import { Plan } from '../types/insurance';
export default function PlanCard({plan, insurerName, onEdit, onDelete}:{plan:Plan; insurerName?:string; onEdit:()=>void; onDelete:()=>void}){
  return (
    <div className="card">
      <div style={{display:'flex',justifyContent:'space-between'}}>
        <div>
          <div style={{fontWeight:900}}>{plan.name}</div>
          <div className="kicker">{insurerName}</div>
        </div>
        <div style={{display:'flex',gap:8}}>
          <button className="btn secondary" onClick={onEdit}>✏️Editar</button>
          <button className="btn" onClick={onDelete}>Eliminar</button>
        </div>
      </div>
      <div style={{marginTop:8}} className="muted">{plan.description}</div>
      <div style={{marginTop:10}}>
        {plan.coverages.map((c,idx)=> <span key={idx} className="tag" style={{marginRight:6}}>{c.name}</span>)}
      </div>
    </div>
  )
}
