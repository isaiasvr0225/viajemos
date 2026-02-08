import type { Car, CarCategory, CarSpecs } from './Car';
import { carCategoryLabels } from './Car';

describe('Car domain entity', () => {
  describe('carCategoryLabels', () => {
    it('has a label for every CarCategory', () => {
      const expectedCategories: CarCategory[] = [
        'Economico',
        'Intermedio',
        'Compacto',
        'SUV',
        'Premium',
        'Van',
      ];

      expectedCategories.forEach((category) => {
        expect(carCategoryLabels[category]).toBeDefined();
        expect(typeof carCategoryLabels[category]).toBe('string');
      });
    });

    it('contains exactly 6 categories', () => {
      expect(Object.keys(carCategoryLabels)).toHaveLength(6);
    });

    it('maps Economico to Económico', () => {
      expect(carCategoryLabels.Economico).toBe('Económico');
    });

    it('maps Intermedio to Intermedio', () => {
      expect(carCategoryLabels.Intermedio).toBe('Intermedio');
    });

    it('maps Compacto to Compacto', () => {
      expect(carCategoryLabels.Compacto).toBe('Compacto');
    });

    it('maps SUV to SUV', () => {
      expect(carCategoryLabels.SUV).toBe('SUV');
    });

    it('maps Premium to Premium', () => {
      expect(carCategoryLabels.Premium).toBe('Premium');
    });

    it('maps Van to Van', () => {
      expect(carCategoryLabels.Van).toBe('Van');
    });
  });

  describe('type structure validity', () => {
    it('allows creating a valid Car object', () => {
      const car: Car = {
        id: 'test-car-1',
        name: 'Test Car',
        category: 'Economico',
        imageUrl: '/images/test.png',
        specs: {
          passengers: 5,
          luggage: 3,
          hasAirConditioning: true,
          transmission: 'automatic',
        },
      };

      expect(car.id).toBe('test-car-1');
      expect(car.name).toBe('Test Car');
      expect(car.category).toBe('Economico');
      expect(car.imageUrl).toBe('/images/test.png');
    });

    it('allows creating a valid CarSpecs object', () => {
      const specs: CarSpecs = {
        passengers: 4,
        luggage: 2,
        hasAirConditioning: false,
        transmission: 'manual',
      };

      expect(specs.passengers).toBe(4);
      expect(specs.luggage).toBe(2);
      expect(specs.hasAirConditioning).toBe(false);
      expect(specs.transmission).toBe('manual');
    });
  });
});
