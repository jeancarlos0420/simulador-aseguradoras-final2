
import React from 'react';
export type TabKey = 'insurers'|'plans'|'calculator';
export default function TabNavigation({current, onChange}:{current:TabKey; onChange:(t:TabKey)=>void}){
  return (
    <div style={{display:'flex',gap:8}}>
      <button onClick={()=>onChange('insurers')}>Aseguradoras</button>
      <button onClick={()=>onChange('plans')}>Planes</button>
      <button onClick={()=>onChange('calculator')}>Calculadora</button>
    </div>
  )
}
