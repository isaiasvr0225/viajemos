import React from 'react';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { CategoryHeader } from './CategoryHeader';

describe('CategoryHeader', () => {
  it('renders as a <header> element', () => {
    render(<CategoryHeader title="SUV" />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it('renders the title', () => {
    render(<CategoryHeader title="SUV" />);
    expect(screen.getByText('SUV')).toBeInTheDocument();
  });

  it('renders a single h2 when mobileTitle is not provided', () => {
    render(<CategoryHeader title="SUV" />);
    const headings = screen.getAllByRole('heading', { level: 2 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('SUV');
  });

  it('renders two h2 elements when mobileTitle is provided', () => {
    render(<CategoryHeader title="SUV Grande" mobileTitle="SUV" />);

    const headings = screen.getAllByRole('heading', { level: 2 });
    expect(headings).toHaveLength(2);
    expect(headings[0]).toHaveTextContent('SUV');
    expect(headings[1]).toHaveTextContent('SUV Grande');
  });

  it('renders resultsCount when provided', () => {
    render(<CategoryHeader title="SUV" resultsCount={15} />);
    expect(screen.getByText('(15) Resultados')).toBeInTheDocument();
  });

  it('renders resultsCount of 0', () => {
    render(<CategoryHeader title="SUV" resultsCount={0} />);
    expect(screen.getByText('(0) Resultados')).toBeInTheDocument();
  });

  it('does not render resultsCount when not provided', () => {
    render(<CategoryHeader title="SUV" />);
    expect(screen.queryByText(/Resultados/)).not.toBeInTheDocument();
  });

  it('renders priceInfo section when priceInfo is provided', () => {
    render(<CategoryHeader title="SUV" priceInfo="Tarifa por día" />);
    expect(screen.getByText('Tarifa por día')).toBeInTheDocument();
    expect(screen.getByText('Desde')).toBeInTheDocument();
  });

  it('does not render right side when priceInfo is not provided', () => {
    render(<CategoryHeader title="SUV" />);
    expect(screen.queryByText('Desde')).not.toBeInTheDocument();
  });

  it('renders mobilePriceInfo as extra span when provided alongside priceInfo', () => {
    render(
      <CategoryHeader
        title="SUV"
        priceInfo="Tarifa por día"
        mobilePriceInfo="Tarifa"
      />
    );

    expect(screen.getByText('Tarifa')).toBeInTheDocument();
    expect(screen.getByText('Tarifa por día')).toBeInTheDocument();
  });

  it('does not render mobilePriceInfo span when not provided', () => {
    render(<CategoryHeader title="SUV" priceInfo="Tarifa por día" />);

    const blueLabels = screen.getAllByText('Tarifa por día');
    expect(blueLabels).toHaveLength(1);
  });

  it('renders priceAmount when provided', () => {
    render(
      <CategoryHeader
        title="SUV"
        priceInfo="Tarifa por día"
        priceAmount="$319,552"
      />
    );
    expect(screen.getByText('$319,552')).toBeInTheDocument();
  });

  it('renders pricePeriod when priceAmount is provided', () => {
    render(
      <CategoryHeader
        title="SUV"
        priceInfo="Tarifa por día"
        priceAmount="$319,552"
        pricePeriod="/día"
      />
    );
    expect(screen.getByText('$319,552')).toBeInTheDocument();
    expect(screen.getByText('/día')).toBeInTheDocument();
  });

  it('does not render pricePeriod when priceAmount is not provided', () => {
    render(
      <CategoryHeader
        title="SUV"
        priceInfo="Tarifa por día"
        pricePeriod="/día"
      />
    );
    expect(screen.queryByText('/día')).not.toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(<CategoryHeader title="SUV" className="my-custom-header" />);
    const header = screen.getByRole('banner');
    expect(header).toHaveClass('my-custom-header');
  });

  it('renders full example with all props', () => {
    render(
      <CategoryHeader
        title="SUV Grande"
        mobileTitle="SUV"
        resultsCount={15}
        priceInfo="Tarifa por día"
        mobilePriceInfo="Tarifa"
        priceAmount="$319,552"
        pricePeriod="/día"
        className="test-class"
      />
    );

    const headings = screen.getAllByRole('heading', { level: 2 });
    expect(headings).toHaveLength(2);
    expect(screen.getByText('(15) Resultados')).toBeInTheDocument();
    expect(screen.getByText('Tarifa')).toBeInTheDocument();
    expect(screen.getByText('Tarifa por día')).toBeInTheDocument();
    expect(screen.getByText('Desde')).toBeInTheDocument();
    expect(screen.getByText('$319,552')).toBeInTheDocument();
    expect(screen.getByText('/día')).toBeInTheDocument();
  });
});
