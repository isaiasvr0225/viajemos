import { mockCars } from './mockCars';

describe('mockCars data', () => {
  it('is a non-empty array', () => {
    expect(Array.isArray(mockCars)).toBe(true);
    expect(mockCars.length).toBeGreaterThan(0);
  });

  it.each(mockCars.map((car, index) => [index, car]))(
    'car at index %i has all required fields',
    (_index, car) => {
      // Required top-level fields
      expect(car).toHaveProperty('id');
      expect(typeof car.id).toBe('string');

      // Provider
      expect(car).toHaveProperty('provider');
      expect(car.provider).toHaveProperty('name');
      expect(car.provider).toHaveProperty('displayName');
      expect(car.provider).toHaveProperty('rating');
      expect(typeof car.provider.name).toBe('string');
      expect(typeof car.provider.displayName).toBe('string');
      expect(typeof car.provider.rating).toBe('number');

      // Car details
      expect(car).toHaveProperty('car');
      expect(car.car).toHaveProperty('name');
      expect(car.car).toHaveProperty('category');
      expect(car.car).toHaveProperty('image');
      expect(typeof car.car.name).toBe('string');
      expect(typeof car.car.category).toBe('string');
      expect(typeof car.car.image).toBe('string');

      // Specs
      expect(car).toHaveProperty('specs');
      expect(Array.isArray(car.specs)).toBe(true);
      expect(car.specs.length).toBeGreaterThan(0);

      // Insurance options
      expect(car).toHaveProperty('insuranceOptions');
      expect(Array.isArray(car.insuranceOptions)).toBe(true);
      expect(car.insuranceOptions.length).toBeGreaterThan(0);
    }
  );

  it.each(mockCars.map((car, index) => [index, car]))(
    'car at index %i has insurance options with required pricing fields',
    (_index, car) => {
      car.insuranceOptions.forEach((option) => {
        expect(option).toHaveProperty('type');
        expect(['with-insurance', 'without-insurance']).toContain(option.type);

        expect(option).toHaveProperty('title');
        expect(typeof option.title).toBe('string');

        expect(option).toHaveProperty('subtitle');
        expect(typeof option.subtitle).toBe('string');

        expect(option).toHaveProperty('currentPrice');
        expect(typeof option.currentPrice).toBe('number');
        expect(option.currentPrice).toBeGreaterThan(0);

        expect(option).toHaveProperty('features');
        expect(Array.isArray(option.features)).toBe(true);
      });
    }
  );

  it('each car has specs with icon and value properties', () => {
    mockCars.forEach((car) => {
      car.specs.forEach((spec) => {
        expect(spec).toHaveProperty('icon');
        expect(spec).toHaveProperty('value');
        expect(typeof spec.icon).toBe('string');
      });
    });
  });

  it('has unique car ids', () => {
    const ids = mockCars.map((car) => car.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });
});
