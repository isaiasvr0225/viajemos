import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CarCard } from './CarCard';
import type { CarCardProps } from './CarCard';

jest.mock('next/image', () => {
  const MockImage = (props: React.ImgHTMLAttributes<HTMLImageElement>) => <img {...props} />;
  MockImage.displayName = 'MockImage';
  return { __esModule: true, default: MockImage };
});

const mockProps: Omit<CarCardProps, 'onReserve' | 'hasInsuranceBadge' | 'className'> = {
  id: 'car-1',
  provider: {
    name: 'hertz' as const,
    displayName: 'Hertz',
    rating: 4.8,
    location: 'Aeropuerto',
  },
  car: {
    name: 'Kia Soul o Similar',
    category: 'Economico',
    image: '/images/car.png',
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
};

describe('CarCard', () => {
  it('renders as an <article> element with aria-labelledby', () => {
    const { container } = render(<CarCard {...mockProps} />);
    const article = container.querySelector('article[aria-labelledby="car-car-1-title"]');
    expect(article).toBeInTheDocument();
    expect(article).toHaveAttribute('aria-labelledby', 'car-car-1-title');
  });

  it('renders provider info', () => {
    render(<CarCard {...mockProps} />);
    expect(screen.getByText('Hertz')).toBeInTheDocument();
    expect(screen.getByText(/Aeropuerto/)).toBeInTheDocument();
  });

  it('renders the car image', () => {
    render(<CarCard {...mockProps} />);
    const carImage = screen.getByAltText('Kia Soul o Similar');
    expect(carImage).toBeInTheDocument();
    expect(carImage).toHaveAttribute('src', '/images/car.png');
  });

  it('splits the car name on " o " and renders model separately', () => {
    render(<CarCard {...mockProps} />);
    expect(screen.getByText('Kia Soul')).toBeInTheDocument();
    expect(screen.getByText('Similar')).toBeInTheDocument();
  });

  it('does not render similar text when car name does not contain " o "', () => {
    const propsWithoutSimilar = {
      ...mockProps,
      car: { ...mockProps.car, name: 'Toyota Corolla' },
    };
    render(<CarCard {...propsWithoutSimilar} />);
    expect(screen.getByText('Toyota Corolla')).toBeInTheDocument();
    expect(screen.queryByText('Similar')).not.toBeInTheDocument();
  });

  it('renders car specs', () => {
    render(<CarCard {...mockProps} />);
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('renders insurance options', () => {
    render(<CarCard {...mockProps} />);
    expect(screen.getByText('Con Seguro')).toBeInTheDocument();
    expect(screen.getByText('Protección Total')).toBeInTheDocument();
  });

  it('renders multiple insurance options', () => {
    const propsWithMultiple = {
      ...mockProps,
      insuranceOptions: [
        ...mockProps.insuranceOptions,
        {
          type: 'without-insurance' as const,
          title: 'Sin Seguro',
          subtitle: 'Básico',
          features: [{ label: 'Sin cobertura', included: false }],
          currentPrice: 250000,
        },
      ],
    };
    render(<CarCard {...propsWithMultiple} />);
    expect(screen.getByText('Con Seguro')).toBeInTheDocument();
    expect(screen.getByText('Sin Seguro')).toBeInTheDocument();
  });

  it('shows the security badge when hasInsuranceBadge is true (default)', () => {
    render(<CarCard {...mockProps} />);
    const badge = screen.getByAltText('Seguro de Viaje Incluido Gratis');
    expect(badge).toBeInTheDocument();
  });

  it('hides the security badge when hasInsuranceBadge is false', () => {
    render(<CarCard {...mockProps} hasInsuranceBadge={false} />);
    expect(screen.queryByAltText('Seguro de Viaje Incluido Gratis')).not.toBeInTheDocument();
  });

  it('calls onReserve with carId and insuranceType when reserve is triggered', async () => {
    const onReserve = jest.fn();
    render(<CarCard {...mockProps} onReserve={onReserve} />);

    const reserveButtons = screen.getAllByText('Reservar');
    const user = userEvent.setup();
    await user.click(reserveButtons[0]);

    expect(onReserve).toHaveBeenCalledWith('car-1', 'with-insurance');
  });

  it('applies the className prop', () => {
    const { container } = render(<CarCard {...mockProps} className="custom-card" />);
    const article = container.querySelector('article[aria-labelledby]');
    expect(article).toBeInTheDocument();
    expect(article!.className).toContain('custom-card');
  });
});
