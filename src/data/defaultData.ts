
import { Insurer, Plan } from '../types/insurance';

export const defaultInsurers: Insurer[] = [
  { id: 'ins-1', name: 'Seguros Elite', description: 'Cobertura premium', color: '#7e3af2' },
  { id: 'ins-2', name: 'Andes Protect', description: 'Coberturas nacionales', color: '#06b6d4' }
];

export const defaultPlans: Plan[] = [
  { id: 'plan-1', insurerId: 'ins-1', name: 'Elite Max', description: 'Máxima cobertura', rule: "base=450000;tasa=0.018;imp=0.22;total=base+(vehicleValue*tasa)+(driverAge<25?130000:0);total=Math.round(total*(1+imp));", deductible: '2% suma asegurada, mínimo $300.000', coverages: [{name:'Daños a terceros'},{name:'Pérdida total'},{name:'Asistencia 24/7'}] },
  { id: 'plan-2', insurerId: 'ins-2', name: 'Andes Plus', description: 'Buen equilibrio precio/beneficio', rule: "base=320000;tasa=0.014;imp=0.19;total=base+(vehicleValue*tasa)+(vehicleValue>50000000?50000:0);total=Math.round(total*(1+imp));", deductible: '3% suma asegurada, mínimo $250.000', coverages: [{name:'Daños a terceros'},{name:'Pérdida parcial y total'}] }
];
