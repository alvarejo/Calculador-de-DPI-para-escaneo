
export enum Unit {
  CM = 'cm',
  MM = 'mm',
  INCHES = 'in',
}

export interface UnitOption {
  value: Unit;
  label: string;
}

export interface CalculationResult {
  scanningDPI: number;
  scaleFactor: number;
}
