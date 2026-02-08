// Domain Entity - Provider
export interface Provider {
  id: string;
  name: ProviderName;
  displayName: string;
  rating: number;
  location?: string;
}

export type ProviderName = 'hertz' | 'avis' | 'dollar' | 'budget' | 'alamo';

export const providerDisplayNames: Record<ProviderName, string> = {
  hertz: 'Hertz',
  avis: 'AVIS',
  dollar: 'dollar.',
  budget: 'Budget',
  alamo: 'Alamo',
};
