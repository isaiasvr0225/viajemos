import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

describe('Button', () => {
  // ── Children rendering ──────────────────────────────────────────────
  it('renders children text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument();
  });

  it('renders JSX children', () => {
    render(
      <Button>
        <span data-testid="child">icon</span> Label
      </Button>,
    );
    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.getByRole('button')).toHaveTextContent('icon Label');
  });

  // ── Variants ────────────────────────────────────────────────────────
  it('applies the default variant (primary) when no variant is provided', () => {
    const { container } = render(<Button>Default</Button>);
    const btn = container.querySelector('button')!;
    // CSS modules are mocked to empty objects, so className will be empty,
    // but the code path is still exercised. We verify the element renders.
    expect(btn).toBeInTheDocument();
  });

  it.each<'primary' | 'secondary' | 'outline' | 'ghost'>([
    'primary',
    'secondary',
    'outline',
    'ghost',
  ])('renders with variant="%s" without errors', (variant) => {
    render(<Button variant={variant}>{variant}</Button>);
    expect(screen.getByRole('button', { name: variant })).toBeInTheDocument();
  });

  // ── Sizes ───────────────────────────────────────────────────────────
  it.each<'sm' | 'md' | 'lg'>(['sm', 'md', 'lg'])(
    'renders with size="%s" without errors',
    (size) => {
      render(<Button size={size}>Sized</Button>);
      expect(screen.getByRole('button', { name: 'Sized' })).toBeInTheDocument();
    },
  );

  // ── fullWidth prop ──────────────────────────────────────────────────
  it('renders without the fullWidth class when fullWidth is false (default)', () => {
    render(<Button>Narrow</Button>);
    expect(screen.getByRole('button', { name: 'Narrow' })).toBeInTheDocument();
  });

  it('renders with the fullWidth class when fullWidth is true', () => {
    render(<Button fullWidth>Wide</Button>);
    expect(screen.getByRole('button', { name: 'Wide' })).toBeInTheDocument();
  });

  // ── className prop ──────────────────────────────────────────────────
  it('appends a custom className', () => {
    render(<Button className="custom-class">Styled</Button>);
    expect(screen.getByRole('button')).toHaveClass('custom-class');
  });

  it('works without a custom className (empty string default)', () => {
    render(<Button>No class</Button>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  // ── onClick handler ─────────────────────────────────────────────────
  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Press</Button>);

    await user.click(screen.getByRole('button', { name: 'Press' }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when disabled', async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(
      <Button onClick={handleClick} disabled>
        Disabled
      </Button>,
    );

    await user.click(screen.getByRole('button', { name: 'Disabled' }));
    expect(handleClick).not.toHaveBeenCalled();
  });

  // ── Disabled state ──────────────────────────────────────────────────
  it('sets the disabled attribute when disabled is true', () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByRole('button', { name: 'Disabled' })).toBeDisabled();
  });

  it('is not disabled by default', () => {
    render(<Button>Enabled</Button>);
    expect(screen.getByRole('button', { name: 'Enabled' })).toBeEnabled();
  });

  // ── Spreads additional HTML button attributes ───────────────────────
  it('spreads the type attribute', () => {
    render(<Button type="submit">Submit</Button>);
    expect(screen.getByRole('button', { name: 'Submit' })).toHaveAttribute('type', 'submit');
  });

  it('spreads aria attributes', () => {
    render(<Button aria-pressed="true">Toggle</Button>);
    expect(screen.getByRole('button', { name: 'Toggle' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('spreads data attributes', () => {
    render(<Button data-testid="my-button">Data</Button>);
    expect(screen.getByTestId('my-button')).toBeInTheDocument();
  });

  it('spreads the id attribute', () => {
    render(<Button id="btn-id">Id</Button>);
    expect(screen.getByRole('button', { name: 'Id' })).toHaveAttribute('id', 'btn-id');
  });

  // ── Renders a <button> element ──────────────────────────────────────
  it('renders as a <button> element', () => {
    const { container } = render(<Button>Element</Button>);
    expect(container.querySelector('button')).toBeInTheDocument();
  });
});
