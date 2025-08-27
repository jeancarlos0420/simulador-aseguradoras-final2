
import React, { useMemo, useState } from 'react';
import { useInsuranceData } from '../hooks/useInsuranceData';

export default function CalculatorForm({onResult}:{onResult:(r:any)=>void}){
  const { insurers, plans, quote } = useInsuranceData();
  const [insurerId, setInsurerId] = useState(insurers[0]?.id || '');
  const [planId, setPlanId] = useState(plans[0]?.id || '');
  const [vehicleValue, setVehicleValue] = useState<number>(20000000);
  const [driverAge, setDriverAge] = useState<number>(30);
  const selectedPlans = useMemo(()=> plans.filter(p=>p.insurerId===insurerId), [plans, insurerId]);
  const submit = (e:React.FormEvent)=>{ e.preventDefault(); const res = quote({insurerId, planId, vehicleValue, driverAge}); onResult(res); }
  return (
    <form onSubmit={submit} style={{display:'grid',gap:8}}>
      <label>Aseguradora</label>
      <select className="input" value={insurerId} onChange={e=>{ setInsurerId(e.target.value); const first = plans.find(p=>p.insurerId===e.target.value); setPlanId(first?.id||''); }}>
        {insurers.map(i=> <option key={i.id} value={i.id}>{i.name}</option>)}
      </select>
      <label>Plan</label>
      <select className="input" value={planId} onChange={e=>setPlanId(e.target.value)}>{selectedPlans.map(p=> <option key={p.id} value={p.id}>{p.name}</option>)}</select>
      <label>Valor del vehículo</label>
      <input className="input" type="number" value={vehicleValue} onChange={e=>setVehicleValue(Number(e.target.value))} />
      <label>Edad del conductor</label>
      <input className="input" type="number" value={driverAge} onChange={e=>setDriverAge(Number(e.target.value))} />
      <div style={{display:'flex',justifyContent:'flex-end'}}><button className="btn" type="submit">Calcular</button></div>
    </form>
  )
}
