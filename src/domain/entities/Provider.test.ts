import type { Provider, ProviderName } from './Provider';
import { providerDisplayNames } from './Provider';

describe('Provider domain entity', () => {
  describe('providerDisplayNames', () => {
    it('has display names for all providers', () => {
      const expectedProviders: ProviderName[] = ['hertz', 'avis', 'dollar', 'budget', 'alamo'];

      expectedProviders.forEach((provider) => {
        expect(providerDisplayNames[provider]).toBeDefined();
        expect(typeof providerDisplayNames[provider]).toBe('string');
      });
    });

    it('contains exactly 5 providers', () => {
      expect(Object.keys(providerDisplayNames)).toHaveLength(5);
    });

    it('maps hertz to Hertz', () => {
      expect(providerDisplayNames.hertz).toBe('Hertz');
    });

    it('maps avis to AVIS', () => {
      expect(providerDisplayNames.avis).toBe('AVIS');
    });

    it('maps dollar to dollar.', () => {
      expect(providerDisplayNames.dollar).toBe('dollar.');
    });

    it('maps budget to Budget', () => {
      expect(providerDisplayNames.budget).toBe('Budget');
    });

    it('maps alamo to Alamo', () => {
      expect(providerDisplayNames.alamo).toBe('Alamo');
    });
  });

  describe('type structure validity', () => {
    it('allows creating a valid Provider object', () => {
      const provider: Provider = {
        id: 'provider-1',
        name: 'hertz',
        displayName: 'Hertz',
        rating: 4.8,
        location: 'Airport',
      };

      expect(provider.id).toBe('provider-1');
      expect(provider.name).toBe('hertz');
      expect(provider.displayName).toBe('Hertz');
      expect(provider.rating).toBe(4.8);
      expect(provider.location).toBe('Airport');
    });

    it('allows creating a Provider without optional location', () => {
      const provider: Provider = {
        id: 'provider-2',
        name: 'avis',
        displayName: 'AVIS',
        rating: 4.5,
      };

      expect(provider.id).toBe('provider-2');
      expect(provider.location).toBeUndefined();
    });
  });
});
