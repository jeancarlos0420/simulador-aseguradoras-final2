
import { Breakdown } from '../types/insurance';

export function calculateFromRule(rule: string, vars: Record<string, any>): Breakdown {
  const ctx = { ...vars, Math };
  let base = 0, tasa = 0, imp = 0, total = 0;
  try {
    const fn = new Function(...Object.keys(ctx), rule + '; return {base,tasa,imp,total};');
    const res = fn(...Object.values(ctx));
    const details = [
      `Base: $${Math.round(res.base||0).toLocaleString()}`,
      `Tasa: ${((res.tasa||0)*100).toFixed(2)}%`,
      `Impuestos: ${((res.imp||0)*100).toFixed(0)}%`,
    ];
    return { details, variables: vars, total: Math.round(res.total||0) };
  } catch (e) {
    console.error('Regla inválida', e);
    return { details: ['Error en la regla - cálculo por defecto'], variables: vars, total: Math.round((vars.vehicleValue||0)*0.02 + 300000) };
  }
}
