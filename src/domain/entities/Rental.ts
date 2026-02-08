// Domain Entity - Rental Offer
import type { Car } from './Car';
import type { Provider } from './Provider';

export interface RentalOffer {
  id: string;
  car: Car;
  provider: Provider;
  insuranceOptions: InsuranceOption[];
  hasInsuranceBadge: boolean;
}

export interface InsuranceOption {
  type: InsuranceType;
  title: string;
  subtitle: string;
  features: InsuranceFeature[];
  pricing: InsurancePricing;
  badge?: InsuranceBadge;
}

export type InsuranceType = 'with-insurance' | 'without-insurance';

export interface InsuranceFeature {
  label: string;
  included: boolean;
}

export interface InsurancePricing {
  originalPrice?: number;
  currentPrice: number;
  totalPrice?: number;
  discount?: number;
  currency: string;
  period: string;
}

export interface InsuranceBadge {
  text: string;
  variant: 'recommended' | 'offer';
}
