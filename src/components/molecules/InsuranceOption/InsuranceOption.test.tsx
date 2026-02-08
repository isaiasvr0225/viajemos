import React from 'react';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { InsuranceOption, InsuranceOptionProps, InsuranceFeature } from './InsuranceOption';

// Helper to format price like the component does
const formatCOP = (price: number): string => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

// Normalize non-breaking spaces to regular spaces
const normalize = (text: string): string => text.replace(/\u00A0/g, ' ');

// Match leaf-only elements whose textContent equals expected
const leafText = (expected: string) => (_content: string, element: Element | null): boolean => {
  if (!element) return false;
  if (element.children.length > 0) return false;
  const text = element.textContent || '';
  return normalize(text).trim() === normalize(expected).trim();
};

describe('InsuranceOption', () => {
  const defaultProps: InsuranceOptionProps = {
    type: 'with-insurance',
    title: 'Seguro Total',
    subtitle: 'Protección completa',
    currentPrice: 319552,
  };

  const sampleFeatures: InsuranceFeature[] = [
    { label: 'Cobertura total', included: true, icon: 'check' },
    { label: 'Asistencia 24h', included: true, icon: 'shield' },
    { label: 'Sin deducible', included: false, icon: 'slash' },
  ];

  describe('basic rendering', () => {
    it('renders title and subtitle', () => {
      render(<InsuranceOption {...defaultProps} />);

      expect(screen.getByText('Seguro Total')).toBeInTheDocument();
      expect(screen.getByText('Protección completa')).toBeInTheDocument();
    });

    it('renders separator between title and subtitle', () => {
      render(<InsuranceOption {...defaultProps} />);
      expect(screen.getByText('-')).toBeInTheDocument();
    });

    it('renders as an article element', () => {
      render(<InsuranceOption {...defaultProps} />);
      expect(screen.getByRole('article')).toBeInTheDocument();
    });

    it('has correct aria-label on article', () => {
      render(<InsuranceOption {...defaultProps} />);
      expect(
        screen.getByLabelText('Opción de seguro: Seguro Total - Protección completa')
      ).toBeInTheDocument();
    });
  });

  describe('features list', () => {
    it('renders features list with icons', () => {
      render(<InsuranceOption {...defaultProps} features={sampleFeatures} />);

      expect(screen.getByText('Cobertura total')).toBeInTheDocument();
      expect(screen.getByText('Asistencia 24h')).toBeInTheDocument();
      expect(screen.getByText('Sin deducible')).toBeInTheDocument();
    });

    it('renders feature icons as img elements', () => {
      render(<InsuranceOption {...defaultProps} features={sampleFeatures} />);

      const featureIcons = screen.getAllByRole('list', { name: 'Características del seguro' });
      expect(featureIcons).toHaveLength(1);

      const list = featureIcons[0];
      const items = list.querySelectorAll('li');
      expect(items).toHaveLength(3);

      items.forEach((item) => {
        const icon = item.querySelector('img');
        expect(icon).toBeInTheDocument();
      });
    });

    it('features ul has aria-label "Características del seguro"', () => {
      render(<InsuranceOption {...defaultProps} features={sampleFeatures} />);
      expect(screen.getByRole('list', { name: 'Características del seguro' })).toBeInTheDocument();
    });

    it('does not render features list when features is empty', () => {
      render(<InsuranceOption {...defaultProps} features={[]} />);
      expect(screen.queryByRole('list', { name: 'Características del seguro' })).not.toBeInTheDocument();
    });

    it('does not render features list when features is not provided', () => {
      render(<InsuranceOption {...defaultProps} />);
      expect(screen.queryByRole('list', { name: 'Características del seguro' })).not.toBeInTheDocument();
    });

    it('maps feature icons to correct image paths', () => {
      render(<InsuranceOption {...defaultProps} features={sampleFeatures} />);

      const featureList = screen.getByRole('list', { name: 'Características del seguro' });
      const imgs = featureList.querySelectorAll('img');

      expect(imgs[0]).toHaveAttribute('src', '/images/icons/shield-tick.svg');
      expect(imgs[1]).toHaveAttribute('src', '/images/icons/security-user.svg');
      expect(imgs[2]).toHaveAttribute('src', '/images/icons/shield-slash.svg');
    });

    it('uses check icon as default when feature icon is not specified', () => {
      const featuresWithoutIcon: InsuranceFeature[] = [
        { label: 'Default feature', included: true },
      ];
      render(<InsuranceOption {...defaultProps} features={featuresWithoutIcon} />);

      const featureList = screen.getByRole('list', { name: 'Características del seguro' });
      const img = featureList.querySelector('img');
      expect(img).toHaveAttribute('src', '/images/icons/shield-tick.svg');
    });
  });

  describe('price formatting', () => {
    it('renders current price formatted as COP in desktop section', () => {
      const { container } = render(<InsuranceOption {...defaultProps} currentPrice={319552} />);

      // The desktop price section has class option__amount
      const amountEl = container.querySelector('.option__amount');
      expect(amountEl).toBeTruthy();
      expect(normalize(amountEl!.textContent || '')).toBe(normalize(formatCOP(319552)));
    });

    it('renders original price with "Antes" prefix in desktop section', () => {
      const { container } = render(<InsuranceOption {...defaultProps} originalPrice={400000} />);

      const strikePriceEl = container.querySelector('.option__strikePrice');
      expect(strikePriceEl).toBeTruthy();
      expect(normalize(strikePriceEl!.textContent || '')).toBe(normalize(`Antes ${formatCOP(400000)}`));
    });

    it('renders discount badge when discount is provided', () => {
      render(<InsuranceOption {...defaultProps} discount={20} />);

      const discountBadges = screen.getAllByText('-20%');
      expect(discountBadges.length).toBeGreaterThanOrEqual(1);
    });

    it('renders total price when provided', () => {
      const { container } = render(<InsuranceOption {...defaultProps} totalPrice={1597760} />);

      const totalEl = container.querySelector('.option__totalText');
      expect(totalEl).toBeTruthy();
      expect(normalize(totalEl!.textContent || '')).toContain('Total');
      expect(normalize(totalEl!.textContent || '')).toContain(normalize(formatCOP(1597760)));
    });

    it('does not render total price text in desktop section when not provided', () => {
      const { container } = render(<InsuranceOption {...defaultProps} />);
      const priceBottom = container.querySelector('.option__priceBottom');
      if (priceBottom) {
        expect(priceBottom.querySelector('.option__totalText')).toBeNull();
      }
    });

    it('renders "| día" period in desktop price section', () => {
      render(<InsuranceOption {...defaultProps} />);
      expect(screen.getByText('| día')).toBeInTheDocument();
    });
  });

  describe('badge rendering', () => {
    it('renders badge in both mobile and desktop locations when badge is provided', () => {
      render(
        <InsuranceOption
          {...defaultProps}
          badge={{ text: 'Recomendado', variant: 'recommended' }}
        />
      );

      const badges = screen.getAllByText('Recomendado');
      // Mobile badge + desktop badge
      expect(badges).toHaveLength(2);
    });

    it('does not render badges when badge is not provided', () => {
      render(<InsuranceOption {...defaultProps} />);
      expect(screen.queryByText('Recomendado')).not.toBeInTheDocument();
    });

    it('renders badge with offer variant', () => {
      render(
        <InsuranceOption
          {...defaultProps}
          badge={{ text: 'Oferta', variant: 'offer' }}
        />
      );

      const badges = screen.getAllByText('Oferta');
      expect(badges).toHaveLength(2);
    });
  });

  describe('button', () => {
    it('renders button with default text "Reservar"', () => {
      render(<InsuranceOption {...defaultProps} />);

      const buttons = screen.getAllByRole('button', { name: 'Reservar' });
      // Mobile button + desktop button column
      expect(buttons.length).toBeGreaterThanOrEqual(2);
    });

    it('renders button with custom buttonText', () => {
      render(<InsuranceOption {...defaultProps} buttonText="Seleccionar" />);

      const buttons = screen.getAllByRole('button', { name: 'Seleccionar' });
      expect(buttons.length).toBeGreaterThanOrEqual(1);
    });

    it('calls onSelect callback when button is clicked', async () => {
      const user = userEvent.setup();
      const handleSelect = jest.fn();

      render(<InsuranceOption {...defaultProps} onSelect={handleSelect} />);

      const buttons = screen.getAllByRole('button', { name: 'Reservar' });
      await user.click(buttons[0]);

      expect(handleSelect).toHaveBeenCalledTimes(1);
    });

    it('renders "Ver Detalles" link button', () => {
      render(<InsuranceOption {...defaultProps} />);
      expect(screen.getByText('Ver Detalles')).toBeInTheDocument();
    });
  });

  describe('type variants', () => {
    it('renders with "with-insurance" type', () => {
      const { container } = render(
        <InsuranceOption {...defaultProps} type="with-insurance" />
      );
      const article = container.querySelector('article');
      expect(article).toBeTruthy();
    });

    it('renders with "without-insurance" type', () => {
      const { container } = render(
        <InsuranceOption {...defaultProps} type="without-insurance" />
      );
      const article = container.querySelector('article');
      expect(article).toBeTruthy();
    });
  });

  describe('isSelected state', () => {
    it('renders without selected state by default', () => {
      const { container } = render(<InsuranceOption {...defaultProps} />);
      const article = container.querySelector('article');
      expect(article).toBeTruthy();
    });

    it('renders with isSelected=true', () => {
      const { container } = render(
        <InsuranceOption {...defaultProps} isSelected={true} />
      );
      const article = container.querySelector('article');
      expect(article).toBeTruthy();
    });

    it('renders with isSelected=false', () => {
      const { container } = render(
        <InsuranceOption {...defaultProps} isSelected={false} />
      );
      const article = container.querySelector('article');
      expect(article).toBeTruthy();
    });
  });

  describe('className prop', () => {
    it('applies custom className', () => {
      const { container } = render(
        <InsuranceOption {...defaultProps} className="custom-insurance" />
      );
      const article = container.querySelector('article');
      expect(article?.className).toContain('custom-insurance');
    });
  });

  describe('full rendering', () => {
    it('renders all elements when all props are given', () => {
      const handleSelect = jest.fn();

      const { container } = render(
        <InsuranceOption
          type="with-insurance"
          title="Seguro Total"
          subtitle="Protección completa"
          features={sampleFeatures}
          originalPrice={400000}
          currentPrice={319552}
          totalPrice={1597760}
          discount={20}
          badge={{ text: 'Recomendado', variant: 'recommended' }}
          isSelected={true}
          buttonVariant="primary"
          buttonText="Reservar ahora"
          onSelect={handleSelect}
          className="full-test"
        />
      );

      // Title and subtitle
      expect(screen.getByText('Seguro Total')).toBeInTheDocument();
      expect(screen.getByText('Protección completa')).toBeInTheDocument();

      // Features
      expect(screen.getByText('Cobertura total')).toBeInTheDocument();
      expect(screen.getByText('Asistencia 24h')).toBeInTheDocument();
      expect(screen.getByText('Sin deducible')).toBeInTheDocument();

      // Desktop prices via class selectors
      const amountEl = container.querySelector('.option__amount');
      expect(normalize(amountEl!.textContent || '')).toBe(normalize(formatCOP(319552)));

      const strikePriceEl = container.querySelector('.option__strikePrice');
      expect(normalize(strikePriceEl!.textContent || '')).toBe(normalize(`Antes ${formatCOP(400000)}`));

      const totalEl = container.querySelector('.option__totalText');
      expect(normalize(totalEl!.textContent || '')).toContain(normalize(formatCOP(1597760)));

      // Discount and recommendation badges
      const discountBadges = screen.getAllByText('-20%');
      expect(discountBadges.length).toBeGreaterThanOrEqual(1);

      const recommendedBadges = screen.getAllByText('Recomendado');
      expect(recommendedBadges).toHaveLength(2);

      // Buttons
      const buttons = screen.getAllByRole('button', { name: 'Reservar ahora' });
      expect(buttons.length).toBeGreaterThanOrEqual(1);
    });
  });
});
