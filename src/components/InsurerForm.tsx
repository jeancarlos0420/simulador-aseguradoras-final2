
import React, { useEffect, useState } from 'react';
import { Insurer } from '../types/insurance';
export default function InsurerForm({initial, onSave}:{initial?:Insurer; onSave:(data:Omit<Insurer,'id'>, id?:string)=>void}){
  const [name,setName]=useState(initial?.name||'');
  const [desc,setDesc]=useState(initial?.description||'');
  const [color,setColor]=useState(initial?.color||'#7e3af2');
  useEffect(()=>{ if(initial){ setName(initial.name); setDesc(initial.description||''); setColor(initial.color||'#7e3af2') } },[initial?.id]);
  return (
    <form className="card" onSubmit={(e)=>{ e.preventDefault(); onSave({name,description:desc,color}, initial?.id); setName(''); setDesc(''); }}>
      <div className="kicker">{initial ? 'Editar aseguradora' : 'Nueva aseguradora'}</div>
      <label>Nombre</label>
      <input className="input" value={name} onChange={e=>setName(e.target.value)} required />
      <label>Descripción</label>
      <textarea className="input" rows={3} value={desc} onChange={e=>setDesc(e.target.value)} />

      <div style={{display:'flex',justifyContent:'flex-end',gap:8,marginTop:8}}>
        <button className="btn" type="submit">{initial?'Guardar':'Crear'}</button>
      </div>
    </form>
  )
}
