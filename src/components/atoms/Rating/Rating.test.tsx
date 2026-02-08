import React from 'react';
import { render, screen } from '@testing-library/react';
import { Rating } from './Rating';

describe('Rating', () => {
  // ── Basic rendering ─────────────────────────────────────────────────
  it('renders without crashing', () => {
    const { container } = render(<Rating value={4} />);
    expect(container.firstChild).toBeInTheDocument();
  });

  // ── value and maxValue props ────────────────────────────────────────
  it('displays the value when showValue is true (default)', () => {
    render(<Rating value={4.5} />);
    expect(screen.getByText('4.5')).toBeInTheDocument();
  });

  it('uses the provided value in the aria-label', () => {
    render(<Rating value={3} />);
    expect(screen.getByRole('img')).toHaveAttribute(
      'aria-label',
      'Rating: 3 out of 5',
    );
  });

  it('uses the provided maxValue in the aria-label', () => {
    render(<Rating value={8} maxValue={10} />);
    expect(screen.getByRole('img')).toHaveAttribute(
      'aria-label',
      'Rating: 8 out of 10',
    );
  });

  it('defaults maxValue to 5', () => {
    render(<Rating value={2} />);
    expect(screen.getByRole('img')).toHaveAttribute(
      'aria-label',
      'Rating: 2 out of 5',
    );
  });

  // ── showValue prop ──────────────────────────────────────────────────
  it('does not display the numeric value when showValue is false', () => {
    render(<Rating value={4} showValue={false} />);
    expect(screen.queryByText('4')).not.toBeInTheDocument();
  });

  it('displays the numeric value when showValue is true', () => {
    render(<Rating value={4} showValue={true} />);
    expect(screen.getByText('4')).toBeInTheDocument();
  });

  it('defaults showValue to true', () => {
    render(<Rating value={3.7} />);
    expect(screen.getByText('3.7')).toBeInTheDocument();
  });

  // ── Sizes ───────────────────────────────────────────────────────────
  it.each<'sm' | 'md' | 'lg'>(['sm', 'md', 'lg'])(
    'renders with size="%s" without errors',
    (size) => {
      render(<Rating value={4} size={size} />);
      expect(screen.getByRole('img')).toBeInTheDocument();
    },
  );

  it('defaults size to "md"', () => {
    render(<Rating value={4} />);
    // With CSS modules mocked, we just verify it renders correctly.
    expect(screen.getByRole('img')).toBeInTheDocument();
  });

  // ── className prop ──────────────────────────────────────────────────
  it('appends a custom className to the root element', () => {
    render(<Rating value={4} className="custom-rating" />);
    expect(screen.getByRole('img')).toHaveClass('custom-rating');
  });

  it('renders without a custom className (empty string default)', () => {
    render(<Rating value={4} />);
    expect(screen.getByRole('img')).toBeInTheDocument();
  });

  // ── Accessibility ───────────────────────────────────────────────────
  it('has role="img" on the root element', () => {
    render(<Rating value={4} />);
    expect(screen.getByRole('img')).toBeInTheDocument();
  });

  it('has an accessible aria-label describing the rating', () => {
    render(<Rating value={4.2} maxValue={5} />);
    expect(screen.getByRole('img')).toHaveAttribute(
      'aria-label',
      'Rating: 4.2 out of 5',
    );
  });

  // ── SVG star ────────────────────────────────────────────────────────
  it('renders an SVG star element with aria-hidden="true"', () => {
    const { container } = render(<Rating value={3} />);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('aria-hidden', 'true');
  });

  it('contains a path element inside the SVG', () => {
    const { container } = render(<Rating value={3} />);
    const path = container.querySelector('svg path');
    expect(path).toBeInTheDocument();
  });

  // ── Edge cases ──────────────────────────────────────────────────────
  it('handles a value of 0', () => {
    render(<Rating value={0} />);
    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAttribute(
      'aria-label',
      'Rating: 0 out of 5',
    );
  });

  it('handles the maximum value equal to value', () => {
    render(<Rating value={5} maxValue={5} />);
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAttribute(
      'aria-label',
      'Rating: 5 out of 5',
    );
  });
});
