
import React from 'react';
import { QuoteResult } from '../types/insurance';
import { X } from 'lucide-react';
export default function ResultModal({result, onClose}:{result:QuoteResult|null; onClose:()=>void}){
  if(!result) return null;
  const { plan, insurer, breakdown, input } = result;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div className="modal-head">
          <div style={{display:'flex',flexDirection:'column'}}><div className="kicker">Resultado · {insurer.name}</div><div style={{fontWeight:900}}>{plan.name}</div></div>
          <button className="btn secondary" onClick={onClose}><X size={16}/> Cerrar</button>
        </div>
        <div className="modal-body">
          <div className="grid cols-2">
            <div className="card">
              <div className="kicker">Desglose</div>
              <ul>{breakdown.details.map((d,idx)=>(<li key={idx} className="kicker">{d}</li>))}</ul>
              <div style={{height:10}}/>
              <div className="kicker">Variables</div>
              <div style={{display:'flex',flexWrap:'wrap',gap:8}}>{Object.entries(breakdown.variables).map(([k,v])=> <span key={k} className="tag">{k}: {String(v)}</span>)}</div>
            </div>
            <div className="card">
              <div className="kicker">Total</div>
              <div className="value-lg">${breakdown.total.toLocaleString()} COP</div>
              <div style={{height:8}}/>
              <div className="kicker">Coberturas</div>
              <div style={{display:'flex',flexWrap:'wrap',gap:8}}>{plan.coverages.map((c,idx)=>(<span key={idx} className="tag">{c.name}</span>))}</div>
              <div style={{height:8}}/>
              <div className="kicker">Deducible</div>
              <div className="tag">{plan.deductible}</div>
              <div style={{height:8}}/>
              <div className="kicker">Observaciones</div>
              <div className="kicker">Ciudad {input.city || '-'} · Edad {input.driverAge} · Vehículo ${input.vehicleValue.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
