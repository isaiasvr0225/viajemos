import type {
  RentalOffer,
  InsuranceOption,
  InsuranceType,
  InsuranceFeature,
  InsurancePricing,
  InsuranceBadge,
} from './Rental';

describe('Rental domain entity', () => {
  describe('type exports', () => {
    it('allows creating a valid InsuranceFeature object', () => {
      const feature: InsuranceFeature = {
        label: 'Cobertura total',
        included: true,
      };

      expect(feature.label).toBe('Cobertura total');
      expect(feature.included).toBe(true);
    });

    it('allows creating a valid InsurancePricing object', () => {
      const pricing: InsurancePricing = {
        currentPrice: 319552,
        currency: 'COP',
        period: 'día',
        originalPrice: 580552,
        totalPrice: 926552,
        discount: 45,
      };

      expect(pricing.currentPrice).toBe(319552);
      expect(pricing.currency).toBe('COP');
      expect(pricing.period).toBe('día');
      expect(pricing.originalPrice).toBe(580552);
      expect(pricing.totalPrice).toBe(926552);
      expect(pricing.discount).toBe(45);
    });

    it('allows creating InsurancePricing without optional fields', () => {
      const pricing: InsurancePricing = {
        currentPrice: 250000,
        currency: 'COP',
        period: 'día',
      };

      expect(pricing.currentPrice).toBe(250000);
      expect(pricing.originalPrice).toBeUndefined();
      expect(pricing.totalPrice).toBeUndefined();
      expect(pricing.discount).toBeUndefined();
    });

    it('allows creating a valid InsuranceBadge object', () => {
      const badge: InsuranceBadge = {
        text: 'Recomendado',
        variant: 'recommended',
      };

      expect(badge.text).toBe('Recomendado');
      expect(badge.variant).toBe('recommended');
    });

    it('allows creating a valid InsuranceOption object', () => {
      const option: InsuranceOption = {
        type: 'with-insurance',
        title: 'Con Seguros',
        subtitle: 'Todo Incluido',
        features: [{ label: 'Seguro Auto Rentado', included: true }],
        pricing: {
          currentPrice: 319552,
          currency: 'COP',
          period: 'día',
        },
        badge: { text: 'Recomendado', variant: 'recommended' },
      };

      expect(option.type).toBe('with-insurance');
      expect(option.title).toBe('Con Seguros');
      expect(option.features).toHaveLength(1);
      expect(option.pricing.currentPrice).toBe(319552);
      expect(option.badge?.text).toBe('Recomendado');
    });

    it('allows creating an InsuranceOption without optional badge', () => {
      const option: InsuranceOption = {
        type: 'without-insurance',
        title: 'Sin Seguros',
        subtitle: 'Básico',
        features: [],
        pricing: {
          currentPrice: 250000,
          currency: 'COP',
          period: 'día',
        },
      };

      expect(option.badge).toBeUndefined();
    });

    it('supports both InsuranceType values', () => {
      const withInsurance: InsuranceType = 'with-insurance';
      const withoutInsurance: InsuranceType = 'without-insurance';

      expect(withInsurance).toBe('with-insurance');
      expect(withoutInsurance).toBe('without-insurance');
    });

    it('allows creating a valid RentalOffer object', () => {
      const offer: RentalOffer = {
        id: 'offer-1',
        car: {
          id: 'car-1',
          name: 'Kia Soul',
          category: 'Economico',
          imageUrl: '/images/car.png',
          specs: {
            passengers: 5,
            luggage: 3,
            hasAirConditioning: true,
            transmission: 'automatic',
          },
        },
        provider: {
          id: 'provider-1',
          name: 'hertz',
          displayName: 'Hertz',
          rating: 4.8,
        },
        insuranceOptions: [
          {
            type: 'with-insurance',
            title: 'Con Seguros',
            subtitle: 'Todo Incluido',
            features: [{ label: 'Seguro Auto Rentado', included: true }],
            pricing: { currentPrice: 319552, currency: 'COP', period: 'día' },
          },
        ],
        hasInsuranceBadge: true,
      };

      expect(offer.id).toBe('offer-1');
      expect(offer.car.name).toBe('Kia Soul');
      expect(offer.provider.name).toBe('hertz');
      expect(offer.insuranceOptions).toHaveLength(1);
      expect(offer.hasInsuranceBadge).toBe(true);
    });
  });
});
