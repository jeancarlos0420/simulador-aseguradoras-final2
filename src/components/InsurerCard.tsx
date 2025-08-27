
import React from 'react';
import { Insurer } from '../types/insurance';
export default function InsurerCard({insurer, onEdit, onDelete}:{insurer:Insurer; onEdit:()=>void; onDelete:()=>void}){
  return (
    <div className="card">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          <div style={{fontWeight:800}}>{insurer.name}</div>
          <div className="kicker">{insurer.description}</div>
        </div>
        <div style={{display:'flex',gap:8}}>
          <button className="btn secondary" onClick={onEdit}>Editar</button>
          <button className="btn" onClick={onDelete}>Eliminar</button>
        </div>
      </div>
    </div>
  )
}
