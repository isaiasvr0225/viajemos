// Domain Entity - Car
export interface Car {
  id: string;
  name: string;
  category: CarCategory;
  imageUrl: string;
  specs: CarSpecs;
}

export type CarCategory = 'Economico' | 'Intermedio' | 'Compacto' | 'SUV' | 'Premium' | 'Van';

export interface CarSpecs {
  passengers: number;
  luggage: number;
  hasAirConditioning: boolean;
  transmission: 'automatic' | 'manual';
}

export const carCategoryLabels: Record<CarCategory, string> = {
  Economico: 'Económico',
  Intermedio: 'Intermedio',
  Compacto: 'Compacto',
  SUV: 'SUV',
  Premium: 'Premium',
  Van: 'Van',
};
