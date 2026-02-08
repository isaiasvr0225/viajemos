import React from 'react';
import { render, screen } from '@testing-library/react';
import { Icon } from './Icon';
import type { IconName, IconSize } from './Icon';

describe('Icon', () => {
  // ── Fill-based icons ────────────────────────────────────────────────
  const fillIcons: IconName[] = [
    'user',
    'location',
    'check',
    'shield',
    'help',
    'globe',
    'chevron-down',
    'menu',
    'close',
    'info',
    'airplane',
  ];

  it.each(fillIcons)('renders fill-based icon "%s" with viewBox 24x24', (name) => {
    const { container } = render(<Icon name={name} aria-label={name} />);
    const svg = container.querySelector('svg')!;
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24');
    expect(svg).toHaveAttribute('fill', 'currentColor');
  });

  it.each(fillIcons)('renders a <path> with a non-empty d attribute for fill icon "%s"', (name) => {
    const { container } = render(<Icon name={name} />);
    const path = container.querySelector('svg path');
    expect(path).toBeInTheDocument();
    expect(path!.getAttribute('d')).not.toBe('');
  });

  // ── Stroke-based icons ──────────────────────────────────────────────
  const strokeIcons: IconName[] = ['users', 'luggage', 'snowflake', 'cog'];

  it.each(strokeIcons)('renders stroke-based icon "%s" with viewBox 16x16', (name) => {
    const { container } = render(<Icon name={name} aria-label={name} />);
    const svg = container.querySelector('svg')!;
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('viewBox', '0 0 16 16');
    expect(svg).toHaveAttribute('fill', 'none');
  });

  it.each(strokeIcons)('renders stroke content (paths) for stroke icon "%s"', (name) => {
    const { container } = render(<Icon name={name} />);
    const paths = container.querySelectorAll('svg path');
    expect(paths.length).toBeGreaterThan(0);
  });

  // ── Sizes ───────────────────────────────────────────────────────────
  const sizes: IconSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

  it.each(sizes)('renders with size="%s" without errors', (size) => {
    const { container } = render(<Icon name="user" size={size} />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('defaults to size "md"', () => {
    const { container } = render(<Icon name="user" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  // ── color prop ──────────────────────────────────────────────────────
  it('applies inline color style when color is provided (fill icon)', () => {
    const { container } = render(<Icon name="user" color="#ff0000" />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveStyle({ color: '#ff0000' });
  });

  it('applies inline color style when color is provided (stroke icon)', () => {
    const { container } = render(<Icon name="users" color="#0000ff" />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveStyle({ color: '#0000ff' });
  });

  it('does not set inline style when color is not provided (fill icon)', () => {
    const { container } = render(<Icon name="user" />);
    const svg = container.querySelector('svg')!;
    expect(svg.getAttribute('style')).toBeNull();
  });

  it('does not set inline style when color is not provided (stroke icon)', () => {
    const { container } = render(<Icon name="users" />);
    const svg = container.querySelector('svg')!;
    expect(svg.getAttribute('style')).toBeNull();
  });

  // ── aria-label and roles ────────────────────────────────────────────
  it('sets role="img" when aria-label is provided', () => {
    render(<Icon name="user" aria-label="User icon" />);
    expect(screen.getByRole('img')).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', 'User icon');
  });

  it('sets role="presentation" when aria-label is not provided', () => {
    const { container } = render(<Icon name="user" />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('role', 'presentation');
  });

  it('sets aria-hidden to true when aria-label is not provided', () => {
    const { container } = render(<Icon name="user" />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('aria-hidden', 'true');
  });

  it('sets aria-hidden to false when aria-label is provided', () => {
    render(<Icon name="check" aria-label="Checkmark" />);
    const svg = screen.getByRole('img');
    expect(svg).toHaveAttribute('aria-hidden', 'false');
  });

  it('sets role="img" on stroke icons when aria-label is provided', () => {
    render(<Icon name="luggage" aria-label="Luggage" />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', 'Luggage');
  });

  it('sets role="presentation" on stroke icons when aria-label is not provided', () => {
    const { container } = render(<Icon name="cog" />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('role', 'presentation');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
  });

  // ── className prop ──────────────────────────────────────────────────
  it('appends a custom className (fill icon)', () => {
    const { container } = render(<Icon name="user" className="my-icon" />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveClass('my-icon');
  });

  it('appends a custom className (stroke icon)', () => {
    const { container } = render(<Icon name="snowflake" className="snow-icon" />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveClass('snow-icon');
  });

  it('renders without a custom className (empty string default)', () => {
    const { container } = render(<Icon name="globe" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });
});
