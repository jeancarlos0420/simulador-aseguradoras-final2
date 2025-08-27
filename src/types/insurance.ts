
export type UUID = string;
export interface Insurer { id: UUID; name: string; description?: string; color?: string }
export interface Coverage { name: string; limit?: string }
export interface Plan { id: UUID; insurerId: UUID; name: string; description?: string; rule: string; deductible?: string; coverages: Coverage[] }
export interface QuoteInput { insurerId: UUID; planId: UUID; vehicleValue: number; driverAge: number; city?: string; notes?: string }
export interface Breakdown { details: string[]; variables: Record<string, string|number|boolean>; total: number }
export interface QuoteResult { plan: Plan; insurer: Insurer; input: QuoteInput; breakdown: Breakdown; createdAt: string }
