
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Insurer, Plan, QuoteInput, QuoteResult } from '../types/insurance';
import { defaultInsurers, defaultPlans } from '../data/defaultData';
import { calculateFromRule } from '../utils/calculationEngine';

type Ctx = {
  insurers: Insurer[];
  plans: Plan[];
  quotes: QuoteResult[];
  createInsurer: (i: Omit<Insurer,'id'>) => void;
  updateInsurer: (id:string, patch: Partial<Insurer>) => void;
  deleteInsurer: (id:string) => void;
  createPlan: (p: Omit<Plan,'id'>) => void;
  updatePlan: (id:string, patch: Partial<Plan>) => void;
  deletePlan: (id:string) => void;
  quote: (input: QuoteInput) => QuoteResult;
};

const Ctx = createContext<Ctx|null>(null);

export function InsuranceDataProvider({children}:{children:React.ReactNode}){
  const [insurers, setInsurers] = useState<Insurer[]>(() => {
    const raw = localStorage.getItem('insurers'); return raw ? JSON.parse(raw) : defaultInsurers;
  });
  const [plans, setPlans] = useState<Plan[]>(() => {
    const raw = localStorage.getItem('plans'); return raw ? JSON.parse(raw) : defaultPlans;
  });
  const [quotes, setQuotes] = useState<QuoteResult[]>(() => {
    const raw = localStorage.getItem('quotes'); return raw ? JSON.parse(raw) : [];
  });

  useEffect(()=> localStorage.setItem('insurers', JSON.stringify(insurers)), [insurers]);
  useEffect(()=> localStorage.setItem('plans', JSON.stringify(plans)), [plans]);
  useEffect(()=> localStorage.setItem('quotes', JSON.stringify(quotes)), [quotes]);

  const createInsurer = (i: Omit<Insurer,'id'>) => {
    const item: Insurer = {...i, id: crypto.randomUUID()};
    setInsurers(s => [...s, item]);
  };
  const updateInsurer = (id:string, patch: Partial<Insurer>) => setInsurers(s => s.map(x=> x.id===id ? {...x, ...patch} : x));
  const deleteInsurer = (id:string) => {
    setInsurers(s => s.filter(x=> x.id!==id));
    setPlans(s => s.filter(p=> p.insurerId !== id));
  };

  const createPlan = (p: Omit<Plan,'id'>) => {
    const item: Plan = {...p, id: crypto.randomUUID()};
    setPlans(s => [...s, item]);
  };
  const updatePlan = (id:string, patch: Partial<Plan>) => setPlans(s => s.map(x=> x.id===id ? {...x, ...patch} : x));
  const deletePlan = (id:string) => setPlans(s => s.filter(x=> x.id!==id));

  const quote = (input: QuoteInput): QuoteResult => {
    const plan = plans.find(p=> p.id === input.planId)!;
    const insurer = insurers.find(i=> i.id === input.insurerId)!;
    const breakdown = calculateFromRule(plan.rule, { vehicleValue: input.vehicleValue, driverAge: input.driverAge, city: input.city });
    const result: QuoteResult = { plan, insurer, input, breakdown, createdAt: new Date().toISOString() };
    setQuotes(s => [result, ...s]);
    return result;
  };

  return <Ctx.Provider value={{insurers, plans, quotes, createInsurer, updateInsurer, deleteInsurer, createPlan, updatePlan, deletePlan, quote}}>{children}</Ctx.Provider>
}

export function useInsuranceData(){ const ctx = useContext(Ctx); if(!ctx) throw new Error('useInsuranceData must be used within provider'); return ctx; }
