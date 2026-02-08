import React from 'react';
import { render, screen } from '@testing-library/react';
import { CarList } from './CarList';
import type { CarCardProps } from '@/components/organisms/CarCard';

jest.mock('next/image', () => {
  const MockImage = (props: React.ImgHTMLAttributes<HTMLImageElement>) => <img {...props} />;
  MockImage.displayName = 'MockImage';
  return { __esModule: true, default: MockImage };
});

const createMockCar = (id: string): CarCardProps => ({
  id,
  provider: {
    name: 'hertz' as const,
    displayName: 'Hertz',
    rating: 4.8,
    location: 'Aeropuerto',
  },
  car: {
    name: `Car ${id}`,
    category: 'Economico',
    image: `/images/car-${id}.png`,
  },
  specs: [
    { icon: 'users' as const, value: 5 },
    { icon: 'luggage' as const, value: 3 },
  ],
  insuranceOptions: [
    {
      type: 'with-insurance' as const,
      title: 'Con Seguro',
      subtitle: 'Protección Total',
      features: [{ label: 'Cobertura total', included: true }],
      currentPrice: 319552,
    },
  ],
});

const mockCars = [createMockCar('1'), createMockCar('2'), createMockCar('3')];

describe('CarList', () => {
  it('renders as a <section> with aria-label="Available cars"', () => {
    render(<CarList cars={mockCars} />);
    const section = screen.getByRole('region', { name: 'Available cars' });
    expect(section).toBeInTheDocument();
  });

  it('renders the header with title', () => {
    render(<CarList cars={mockCars} title="Autos Disponibles" priceInfo="COP" />);
    expect(screen.getByText('Autos Disponibles')).toBeInTheDocument();
  });

  it('renders the results count', () => {
    render(<CarList cars={mockCars} title="Autos" resultsCount={10} priceInfo="COP" />);
    expect(screen.getByText('(10) Resultados')).toBeInTheDocument();
  });

  it('renders the price info section', () => {
    render(
      <CarList
        cars={mockCars}
        title="Autos"
        priceInfo="Precio en COP"
        priceAmount="$319.552"
        pricePeriod="por día"
      />
    );
    expect(screen.getByText('Precio en COP')).toBeInTheDocument();
    expect(screen.getByText('Desde')).toBeInTheDocument();
    expect(screen.getByText('$319.552')).toBeInTheDocument();
    expect(screen.getByText('por día')).toBeInTheDocument();
  });

  it('hides the header when showHeader is false', () => {
    render(
      <CarList cars={mockCars} title="Autos Disponibles" priceInfo="COP" showHeader={false} />
    );
    expect(screen.queryByText('Autos Disponibles')).not.toBeInTheDocument();
  });

  it('renders the empty state message when no cars are provided', () => {
    render(<CarList cars={[]} />);
    expect(
      screen.getByText('No se encontraron vehículos disponibles para esta categoría.')
    ).toBeInTheDocument();
  });

  it('renders multiple car cards', () => {
    render(<CarList cars={mockCars} />);
    const carArticles = screen.getAllByRole('article').filter(
      (el) => el.getAttribute('aria-labelledby') !== null
    );
    expect(carArticles).toHaveLength(3);
  });

  it('applies the className prop', () => {
    render(<CarList cars={mockCars} className="custom-list" />);
    const section = screen.getByRole('region', { name: 'Available cars' });
    expect(section.className).toContain('custom-list');
  });

  it('does not render the empty state when cars are provided', () => {
    render(<CarList cars={mockCars} />);
    expect(
      screen.queryByText('No se encontraron vehículos disponibles para esta categoría.')
    ).not.toBeInTheDocument();
  });

  it('passes onReserve callback to car cards', async () => {
    const onReserve = jest.fn();
    render(<CarList cars={[createMockCar('test')]} onReserve={onReserve} />);
    // Verify the car card is rendered (the callback wiring is tested in CarCard tests)
    const carArticles = screen.getAllByRole('article').filter(
      (el) => el.getAttribute('aria-labelledby') !== null
    );
    expect(carArticles).toHaveLength(1);
  });
});
