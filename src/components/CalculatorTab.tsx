
import React, { useState } from 'react';
import CalculatorForm from './CalculatorForm';
import ResultModal from './ResultModal';
import { useInsuranceData } from '../hooks/useInsuranceData';

export default function CalculatorTab(){
  const { quotes } = useInsuranceData();
  const [modal, setModal] = useState<any>(null);
  return (
    <div className="grid cols-2">
      <div className="card">
        <div className="kicker">Nueva cotización</div>
        <CalculatorForm onResult={(r)=> setModal(r)} />
      </div>
      <div className="card">
        <div className="kicker">Historial</div>
        <table className="table">
          <thead><tr><th>Fecha</th><th>Plan</th><th>Aseguradora</th><th>Total</th></tr></thead>
          <tbody>
            {quotes.map((q,idx)=>(<tr key={idx} onClick={()=>setModal(q)} style={{cursor:'pointer'}}><td>{new Date(q.createdAt).toLocaleString()}</td><td>{q.plan.name}</td><td>{q.insurer.name}</td><td>${q.breakdown.total.toLocaleString()}</td></tr>))}
          </tbody>
        </table>
      </div>
      <ResultModal result={modal} onClose={()=>setModal(null)} />
    </div>
  )
}
