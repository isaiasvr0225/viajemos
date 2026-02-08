import React from 'react';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { CarSpecs, CarSpec } from './CarSpecs';

describe('CarSpecs', () => {
  const defaultSpecs: CarSpec[] = [
    { icon: 'user', value: 5 },
    { icon: 'luggage', value: 3 },
    { icon: 'snowflake', value: 'A/C' },
  ];

  it('renders a list of specs', () => {
    render(<CarSpecs specs={defaultSpecs} />);

    const list = screen.getByRole('list', { name: 'Car specifications' });
    expect(list).toBeInTheDocument();

    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(3);
  });

  it('renders the correct values for each spec', () => {
    render(<CarSpecs specs={defaultSpecs} />);

    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('A/C')).toBeInTheDocument();
  });

  it('renders with different icon names', () => {
    const specs: CarSpec[] = [
      { icon: 'cog', value: 'Manual', label: 'Transmission' },
      { icon: 'users', value: 7, label: 'Passengers' },
    ];
    render(<CarSpecs specs={specs} />);

    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(screen.getByText('Manual')).toBeInTheDocument();
    expect(screen.getByText('7')).toBeInTheDocument();
  });

  it('renders icons with aria-label from spec label when provided', () => {
    const specs: CarSpec[] = [
      { icon: 'user', value: 5, label: 'Passengers' },
    ];
    render(<CarSpecs specs={specs} />);

    expect(screen.getByLabelText('Passengers')).toBeInTheDocument();
  });

  it('renders icons with aria-label from spec value when label is not provided', () => {
    const specs: CarSpec[] = [
      { icon: 'user', value: 5 },
    ];
    render(<CarSpecs specs={specs} />);

    expect(screen.getByLabelText('5')).toBeInTheDocument();
  });

  it('renders with sm size', () => {
    const { container } = render(<CarSpecs specs={defaultSpecs} size="sm" />);
    const list = container.querySelector('ul');
    expect(list).toBeInTheDocument();
  });

  it('renders with md size (default)', () => {
    const { container } = render(<CarSpecs specs={defaultSpecs} />);
    const list = container.querySelector('ul');
    expect(list).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(<CarSpecs specs={defaultSpecs} className="custom-class" />);

    const list = screen.getByRole('list', { name: 'Car specifications' });
    expect(list).toHaveClass('custom-class');
  });

  it('has role="list" attribute', () => {
    render(<CarSpecs specs={defaultSpecs} />);
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  it('has aria-label="Car specifications"', () => {
    render(<CarSpecs specs={defaultSpecs} />);
    const list = screen.getByRole('list');
    expect(list).toHaveAttribute('aria-label', 'Car specifications');
  });

  it('renders an empty list when specs is an empty array', () => {
    render(<CarSpecs specs={[]} />);

    const list = screen.getByRole('list', { name: 'Car specifications' });
    expect(list).toBeInTheDocument();
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });

  it('renders string and number values correctly', () => {
    const specs: CarSpec[] = [
      { icon: 'user', value: 4 },
      { icon: 'snowflake', value: 'A/C' },
    ];
    render(<CarSpecs specs={specs} />);

    expect(screen.getByText('4')).toBeInTheDocument();
    expect(screen.getByText('A/C')).toBeInTheDocument();
  });

  it('renders SVG icons for each spec item', () => {
    render(<CarSpecs specs={defaultSpecs} />);

    const items = screen.getAllByRole('listitem');
    items.forEach((item) => {
      const svg = item.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });
  });
});
