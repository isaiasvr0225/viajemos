import React from 'react';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { PriceDisplay } from './PriceDisplay';

// Helper to format price like the component does
const formatCOP = (price: number, currency = 'COP'): string => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

// Normalize non-breaking spaces to regular spaces for text comparison
const normalize = (text: string): string => text.replace(/\u00A0/g, ' ');

// Match only leaf-level elements whose own direct text matches (not ancestor textContent)
const priceText = (expected: string) => (_content: string, element: Element | null): boolean => {
  if (!element) return false;
  // Only match if the element has no child elements (leaf node) or is a <span>/<s>
  const hasChildElements = element.querySelector('*');
  // For exact match: check textContent of the element itself
  const text = element.textContent || '';
  return !hasChildElements && normalize(text).trim() === normalize(expected).trim();
};

describe('PriceDisplay', () => {
  it('renders the current price formatted as COP', () => {
    render(<PriceDisplay currentPrice={319552} />);

    const formattedPrice = formatCOP(319552);
    expect(screen.getByText(priceText(formattedPrice))).toBeInTheDocument();
  });

  it('renders the default period "/día"', () => {
    render(<PriceDisplay currentPrice={100000} />);
    expect(screen.getByText('/día')).toBeInTheDocument();
  });

  it('does not render original price when not provided', () => {
    const { container } = render(<PriceDisplay currentPrice={319552} />);

    // The price__main div should be empty (no original price, no discount)
    const mainDiv = container.querySelector('.price__main');
    expect(mainDiv).toBeEmptyDOMElement();
  });

  it('renders original price when provided', () => {
    render(<PriceDisplay currentPrice={319552} originalPrice={400000} />);

    const formattedOriginal = formatCOP(400000);
    expect(screen.getByText(priceText(formattedOriginal))).toBeInTheDocument();
  });

  it('does not render discount badge when discount is not provided', () => {
    render(<PriceDisplay currentPrice={319552} />);
    expect(screen.queryByText(/-\d+%/)).not.toBeInTheDocument();
  });

  it('renders discount badge when discount is provided', () => {
    render(<PriceDisplay currentPrice={319552} discount={20} />);
    expect(screen.getByText('-20%')).toBeInTheDocument();
  });

  it('does not render total price when not provided', () => {
    render(<PriceDisplay currentPrice={319552} />);
    expect(screen.queryByText(/Total/)).not.toBeInTheDocument();
  });

  it('renders total price when provided', () => {
    render(<PriceDisplay currentPrice={319552} totalPrice={1597760} />);

    const formattedTotal = formatCOP(1597760);
    // The Text atom renders: "Total {formattedTotal}" inside a <span>
    const totalEl = screen.getByText((_content, element) => {
      if (!element || element.children.length > 0) return false;
      const text = normalize(element.textContent || '');
      return text.includes('Total') && text.includes(normalize(formattedTotal));
    });
    expect(totalEl).toBeInTheDocument();
  });

  it('uses COP as default currency', () => {
    render(<PriceDisplay currentPrice={100000} />);

    const formattedPrice = formatCOP(100000, 'COP');
    expect(screen.getByText(priceText(formattedPrice))).toBeInTheDocument();
  });

  it('supports custom currency', () => {
    const formatUSD = (price: number) =>
      new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(price);

    render(<PriceDisplay currentPrice={50} currency="USD" />);

    const formattedPrice = formatUSD(50);
    expect(screen.getByText(priceText(formattedPrice))).toBeInTheDocument();
  });

  it('renders custom period', () => {
    render(<PriceDisplay currentPrice={319552} period="/semana" />);
    expect(screen.getByText('/semana')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(
      <PriceDisplay currentPrice={319552} className="custom-price-class" />
    );

    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveClass('custom-price-class');
  });

  it('renders all elements together: originalPrice, discount, currentPrice, totalPrice', () => {
    render(
      <PriceDisplay
        originalPrice={400000}
        currentPrice={319552}
        totalPrice={1597760}
        discount={20}
      />
    );

    expect(screen.getByText(priceText(formatCOP(400000)))).toBeInTheDocument();
    expect(screen.getByText('-20%')).toBeInTheDocument();
    expect(screen.getByText(priceText(formatCOP(319552)))).toBeInTheDocument();
    expect(screen.getByText((_content, element) => {
      if (!element || element.children.length > 0) return false;
      const text = normalize(element.textContent || '');
      return text.includes('Total') && text.includes(normalize(formatCOP(1597760)));
    })).toBeInTheDocument();
    expect(screen.getByText('/día')).toBeInTheDocument();
  });

  it('formats prices using Intl.NumberFormat with es-CO locale', () => {
    render(<PriceDisplay currentPrice={1234567} />);

    const formatted = formatCOP(1234567);
    expect(screen.getByText(priceText(formatted))).toBeInTheDocument();
  });
});
