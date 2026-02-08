import React from 'react';
import { render, screen } from '@testing-library/react';
import { Sidebar } from './Sidebar';
import type { CategoryFeature } from './Sidebar';

jest.mock('next/image', () => {
  const MockImage = (props: React.ImgHTMLAttributes<HTMLImageElement>) => <img {...props} />;
  MockImage.displayName = 'MockImage';
  return { __esModule: true, default: MockImage };
});

const mockFeatures: CategoryFeature[] = [
  { icon: 'users', label: '5 Pasajeros' },
  { icon: 'luggage', label: '3 Maletas', hasInfo: true },
  { icon: 'snowflake', label: 'Aire Acondicionado' },
  { icon: 'cog', label: 'Caja Automatica' },
];

describe('Sidebar', () => {
  it('renders as an <aside> element with aria-label="Category filter"', () => {
    render(<Sidebar categoryName="Economico" features={mockFeatures} />);
    const aside = screen.getByRole('complementary', { name: 'Category filter' });
    expect(aside).toBeInTheDocument();
  });

  it('renders the category name', () => {
    render(<Sidebar categoryName="Economico" features={mockFeatures} />);
    expect(screen.getByText('Economico')).toBeInTheDocument();
  });

  it('renders the results count when provided', () => {
    render(<Sidebar categoryName="Economico" features={mockFeatures} resultsCount={12} />);
    expect(screen.getByText('(12) Resultados')).toBeInTheDocument();
  });

  it('does not render results count when not provided', () => {
    render(<Sidebar categoryName="Economico" features={mockFeatures} />);
    expect(screen.queryByText(/Resultados/)).not.toBeInTheDocument();
  });

  it('renders the category image when provided', () => {
    render(
      <Sidebar
        categoryName="Economico"
        features={mockFeatures}
        categoryImage="/images/category.png"
      />
    );
    const image = screen.getByAltText('Categoría Economico');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', '/images/category.png');
  });

  it('does not render a category image when not provided', () => {
    render(<Sidebar categoryName="Economico" features={mockFeatures} />);
    expect(screen.queryByAltText('Categoría Economico')).not.toBeInTheDocument();
  });

  it('renders all features in the list', () => {
    render(<Sidebar categoryName="Economico" features={mockFeatures} />);
    const list = screen.getByRole('list');
    expect(list).toBeInTheDocument();

    expect(screen.getByText('5 Pasajeros')).toBeInTheDocument();
    expect(screen.getByText('3 Maletas')).toBeInTheDocument();
    expect(screen.getByText('Aire Acondicionado')).toBeInTheDocument();
    expect(screen.getByText('Caja Automatica')).toBeInTheDocument();
  });

  it('renders the info icon for features with hasInfo=true', () => {
    render(<Sidebar categoryName="Economico" features={mockFeatures} />);
    const infoIcon = screen.getByAltText('Más información');
    expect(infoIcon).toBeInTheDocument();
    expect(infoIcon).toHaveAttribute('src', '/images/icons/info-circle.svg');
  });

  it('does not render info icon for features without hasInfo', () => {
    const featuresWithoutInfo: CategoryFeature[] = [
      { icon: 'users', label: '5 Pasajeros' },
    ];
    render(<Sidebar categoryName="Economico" features={featuresWithoutInfo} />);
    expect(screen.queryByAltText('Más información')).not.toBeInTheDocument();
  });

  it('applies the className prop', () => {
    render(<Sidebar categoryName="Economico" features={mockFeatures} className="custom-sidebar" />);
    const aside = screen.getByRole('complementary', { name: 'Category filter' });
    expect(aside.className).toContain('custom-sidebar');
  });
});
