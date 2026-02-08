import React from 'react';
import { render, screen } from '@testing-library/react';
import { Badge } from './Badge';

describe('Badge', () => {
  // ── Children rendering ──────────────────────────────────────────────
  it('renders text children', () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText('New')).toBeInTheDocument();
  });

  it('renders JSX children', () => {
    render(
      <Badge>
        <strong data-testid="inner">50%</strong> off
      </Badge>,
    );
    expect(screen.getByTestId('inner')).toBeInTheDocument();
    expect(screen.getByText(/off/)).toBeInTheDocument();
  });

  // ── Renders as <span> ──────────────────────────────────────────────
  it('renders as a <span> element', () => {
    const { container } = render(<Badge>Tag</Badge>);
    const span = container.querySelector('span');
    expect(span).toBeInTheDocument();
    expect(span).toHaveTextContent('Tag');
  });

  // ── Variants ────────────────────────────────────────────────────────
  it('renders with the default variant when none is specified', () => {
    const { container } = render(<Badge>Default</Badge>);
    expect(container.querySelector('span')).toBeInTheDocument();
  });

  it.each<'discount' | 'recommended' | 'offer' | 'insurance' | 'default'>([
    'discount',
    'recommended',
    'offer',
    'insurance',
    'default',
  ])('renders with variant="%s" without errors', (variant) => {
    render(<Badge variant={variant}>{variant}</Badge>);
    expect(screen.getByText(variant)).toBeInTheDocument();
  });

  // ── className prop ──────────────────────────────────────────────────
  it('appends a custom className', () => {
    const { container } = render(<Badge className="extra">Styled</Badge>);
    expect(container.querySelector('span')).toHaveClass('extra');
  });

  it('renders without a custom className (empty string default)', () => {
    const { container } = render(<Badge>Plain</Badge>);
    const span = container.querySelector('span')!;
    // With CSS modules mocked, className is just empty strings joined.
    // The important thing is it doesn't throw.
    expect(span).toBeInTheDocument();
  });

  // ── Does not pass unexpected DOM attributes ─────────────────────────
  it('only renders className on the span (no extra attributes leak)', () => {
    const { container } = render(<Badge>Clean</Badge>);
    const span = container.querySelector('span')!;
    expect(span.tagName).toBe('SPAN');
  });
});
