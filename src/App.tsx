
import React, { useState } from 'react';
import { InsuranceDataProvider } from './hooks/useInsuranceData';
import InsurersTab from './components/InsurersTab';
import PlansTab from './components/PlansTab';
import CalculatorTab from './components/CalculatorTab';

export default function App(){
  const [page, setPage] = useState<'dashboard'|'insurers'|'plans'|'calculator'|'reports'|'landing'>('dashboard');

  return (
    <InsuranceDataProvider>
      <div className="app-shell">
        <aside className="sidebar">
          <div className="brand"><div className="logo"></div><h2>ASEGURADORA JCMP</h2></div>
          <nav className="nav">
            <button className={page==='dashboard'?'active':''} onClick={()=>setPage('dashboard')}>Dashboard</button>
            <button className={page==='insurers'?'active':''} onClick={()=>setPage('insurers')}>Aseguradoras</button>
            <button className={page==='plans'?'active':''} onClick={()=>setPage('plans')}>Planes</button>
            <button className={page==='calculator'?'active':''} onClick={()=>setPage('calculator')}>Calculadora</button>
            <button className={page==='reports'?'active':''} onClick={()=>setPage('reports')}>Reportes</button>
          
          </nav>
        </aside>
        <main className="main">
          <div className="header">
            <input className="search" placeholder="Buscar..." />
            <div style={{display:'flex',gap:10,alignItems:'center'}}>
              <div className="tag">Usuario</div>
            </div>
          </div>

          {page==='dashboard' && (
            <div className="grid cols-3">
              <div className="card"><div className="kicker">Ventas totales</div><div className="value-lg">$4500</div></div>
              <div className="card"><div className="kicker">Pólizas</div><div className="value-lg">5000</div></div>
              <div className="card"><div className="kicker">Productos</div><div className="value-lg">1000</div></div>
            </div>
          )}

          {page==='insurers' && <InsurersTab />}
          {page==='plans' && <PlansTab />}
          {page==='calculator' && <CalculatorTab />}
          {page==='reports' && <div className="card"><div className="kicker">Reportes</div><p className="muted">Listado de cotizaciones y métricas.</p></div>}
          

        </main>
      </div>
    </InsuranceDataProvider>
  )
}
