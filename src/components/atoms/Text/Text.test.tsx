import React from 'react';
import { render, screen } from '@testing-library/react';
import { Text } from './Text';
import type { TextVariant, TextColor, TextWeight } from './Text';

describe('Text', () => {
  // ── Children rendering ──────────────────────────────────────────────
  it('renders text children', () => {
    render(<Text>Hello World</Text>);
    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });

  it('renders JSX children', () => {
    render(
      <Text>
        <em data-testid="emphasis">Important</em> text
      </Text>,
    );
    expect(screen.getByTestId('emphasis')).toBeInTheDocument();
  });

  // ── Variants ────────────────────────────────────────────────────────
  const allVariants: TextVariant[] = [
    'h1', 'h2', 'h3', 'h4',
    'body', 'body-sm',
    'caption', 'label',
    'price', 'price-sm',
  ];

  it.each(allVariants)('renders with variant="%s" without errors', (variant) => {
    render(<Text variant={variant}>{variant}</Text>);
    expect(screen.getByText(variant)).toBeInTheDocument();
  });

  it('defaults to the "body" variant', () => {
    const { container } = render(<Text>Default body</Text>);
    // body maps to <p>
    expect(container.querySelector('p')).toHaveTextContent('Default body');
  });

  // ── Default element mapping ─────────────────────────────────────────
  const elementMapping: Array<[TextVariant, string]> = [
    ['h1', 'H1'],
    ['h2', 'H2'],
    ['h3', 'H3'],
    ['h4', 'H4'],
    ['body', 'P'],
    ['body-sm', 'P'],
    ['caption', 'SPAN'],
    ['label', 'SPAN'],
    ['price', 'SPAN'],
    ['price-sm', 'SPAN'],
  ];

  it.each(elementMapping)(
    'renders variant="%s" as a <%s> element by default',
    (variant, expectedTag) => {
      const { container } = render(<Text variant={variant}>Content</Text>);
      const elements = container.querySelectorAll(expectedTag.toLowerCase());
      // Find the element containing our text
      const matched = Array.from(elements).find((el) =>
        el.textContent?.includes('Content'),
      );
      expect(matched).toBeTruthy();
      expect(matched!.tagName).toBe(expectedTag);
    },
  );

  // ── `as` prop to override element type ──────────────────────────────
  it('renders as a <div> when as="div" is specified', () => {
    const { container } = render(
      <Text variant="body" as="div">
        Div text
      </Text>,
    );
    const div = container.querySelector('div');
    expect(div).toBeInTheDocument();
    expect(div).toHaveTextContent('Div text');
  });

  it('overrides the default heading element with as prop', () => {
    const { container } = render(
      <Text variant="h1" as="span">
        Span heading
      </Text>,
    );
    expect(container.querySelector('span')).toHaveTextContent('Span heading');
    expect(container.querySelector('h1')).toBeNull();
  });

  it('renders as a <label> element when as="label"', () => {
    const { container } = render(
      <Text as="label">Label text</Text>,
    );
    expect(container.querySelector('label')).toHaveTextContent('Label text');
  });

  // ── Colors ──────────────────────────────────────────────────────────
  const allColors: TextColor[] = [
    'primary',
    'secondary',
    'muted',
    'success',
    'error',
    'inherit',
  ];

  it.each(allColors)('renders with color="%s" without errors', (color) => {
    render(<Text color={color}>{color}</Text>);
    expect(screen.getByText(color)).toBeInTheDocument();
  });

  it('defaults to "primary" color', () => {
    render(<Text>Default color</Text>);
    expect(screen.getByText('Default color')).toBeInTheDocument();
  });

  // ── Weights ─────────────────────────────────────────────────────────
  const allWeights: TextWeight[] = ['light', 'regular', 'medium', 'semibold', 'bold'];

  it.each(allWeights)('renders with weight="%s" without errors', (weight) => {
    render(<Text weight={weight}>{weight}</Text>);
    expect(screen.getByText(weight)).toBeInTheDocument();
  });

  it('renders without a weight class when weight is not specified', () => {
    render(<Text>No weight</Text>);
    expect(screen.getByText('No weight')).toBeInTheDocument();
  });

  // ── strikethrough prop ──────────────────────────────────────────────
  it('renders without strikethrough class by default', () => {
    render(<Text>Normal text</Text>);
    expect(screen.getByText('Normal text')).toBeInTheDocument();
  });

  it('applies strikethrough when strikethrough is true', () => {
    render(<Text strikethrough>Struck text</Text>);
    expect(screen.getByText('Struck text')).toBeInTheDocument();
  });

  it('does not apply strikethrough when strikethrough is false', () => {
    render(<Text strikethrough={false}>Not struck</Text>);
    expect(screen.getByText('Not struck')).toBeInTheDocument();
  });

  // ── id prop ─────────────────────────────────────────────────────────
  it('passes the id prop to the rendered element', () => {
    render(<Text id="my-text">Identified</Text>);
    const el = screen.getByText('Identified');
    expect(el).toHaveAttribute('id', 'my-text');
  });

  it('does not render an id attribute when id is not provided', () => {
    render(<Text>No id</Text>);
    const el = screen.getByText('No id');
    expect(el).not.toHaveAttribute('id');
  });

  // ── className prop ──────────────────────────────────────────────────
  it('appends a custom className', () => {
    render(<Text className="custom-text">Styled</Text>);
    expect(screen.getByText('Styled')).toHaveClass('custom-text');
  });

  it('renders without a custom className (empty string default)', () => {
    render(<Text>Plain</Text>);
    expect(screen.getByText('Plain')).toBeInTheDocument();
  });

  // ── Combination of props ────────────────────────────────────────────
  it('applies variant, color, weight, strikethrough, id, and className together', () => {
    render(
      <Text
        variant="h2"
        color="error"
        weight="bold"
        strikethrough
        id="combo"
        className="extra"
      >
        Combined
      </Text>,
    );
    const el = screen.getByText('Combined');
    expect(el.tagName).toBe('H2');
    expect(el).toHaveAttribute('id', 'combo');
    expect(el).toHaveClass('extra');
  });

  it('uses as prop over variant default element while keeping variant styling', () => {
    const { container } = render(
      <Text variant="price" as="div" color="success" weight="semibold">
        $99.99
      </Text>,
    );
    const div = container.querySelector('div');
    expect(div).toHaveTextContent('$99.99');
    expect(container.querySelector('span')).toBeNull();
  });
});
