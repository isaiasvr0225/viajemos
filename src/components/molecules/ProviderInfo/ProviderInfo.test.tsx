import React from 'react';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { ProviderInfo, ProviderName } from './ProviderInfo';

jest.mock('next/image', () => {
  const MockImage = (props: React.ImgHTMLAttributes<HTMLImageElement>) => <img {...props} />;
  MockImage.displayName = 'MockImage';
  return { __esModule: true, default: MockImage };
});

describe('ProviderInfo', () => {
  const defaultProps = {
    name: 'hertz' as ProviderName,
    displayName: 'Hertz',
    rating: 4.5,
  };

  describe('logo rendering', () => {
    it('renders an Image when logoImage is provided', () => {
      render(<ProviderInfo {...defaultProps} logoImage="/images/hertz-logo.png" />);

      const img = screen.getByAltText('Hertz');
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute('src', '/images/hertz-logo.png');
    });

    it('renders two Images when both logoImage and desktopLogoImage are provided', () => {
      render(
        <ProviderInfo
          {...defaultProps}
          logoImage="/images/hertz-mobile.png"
          desktopLogoImage="/images/hertz-desktop.png"
        />
      );

      const images = screen.getAllByAltText('Hertz');
      expect(images).toHaveLength(2);
      expect(images[0]).toHaveAttribute('src', '/images/hertz-mobile.png');
      expect(images[1]).toHaveAttribute('src', '/images/hertz-desktop.png');
    });

    it('renders a text logo div when logoImage is not provided', () => {
      render(<ProviderInfo {...defaultProps} />);

      const logoText = screen.getByText('Hertz');
      expect(logoText).toBeInTheDocument();
    });

    it('applies hertz provider styles to text logo', () => {
      render(<ProviderInfo {...defaultProps} />);

      const logoText = screen.getByText('Hertz');
      const logoBg = logoText.closest('div');
      expect(logoBg).toHaveStyle({
        backgroundColor: '#ffd100',
        color: '#000000',
      });
      expect(logoText).toHaveStyle({ fontStyle: 'italic' });
    });

    it('applies avis provider styles to text logo', () => {
      render(
        <ProviderInfo
          name="avis"
          displayName="Avis"
          rating={4.0}
        />
      );

      const logoText = screen.getByText('Avis');
      const logoBg = logoText.closest('div');
      expect(logoBg).toHaveStyle({
        backgroundColor: '#d4002a',
        color: '#ffffff',
      });
      expect(logoText).toHaveStyle({ fontStyle: 'normal' });
    });

    it('applies dollar provider styles to text logo', () => {
      render(
        <ProviderInfo
          name="dollar"
          displayName="Dollar"
          rating={3.8}
        />
      );

      const logoText = screen.getByText('Dollar');
      const logoBg = logoText.closest('div');
      expect(logoBg).toHaveStyle({
        backgroundColor: '#007a3d',
        color: '#ffffff',
      });
    });

    it('applies budget provider styles to text logo', () => {
      render(
        <ProviderInfo
          name="budget"
          displayName="Budget"
          rating={3.5}
        />
      );

      const logoText = screen.getByText('Budget');
      const logoBg = logoText.closest('div');
      expect(logoBg).toHaveStyle({
        backgroundColor: '#f37021',
        color: '#ffffff',
      });
    });

    it('applies alamo provider styles to text logo', () => {
      render(
        <ProviderInfo
          name="alamo"
          displayName="Alamo"
          rating={4.2}
        />
      );

      const logoText = screen.getByText('Alamo');
      const logoBg = logoText.closest('div');
      expect(logoBg).toHaveStyle({
        backgroundColor: '#00529b',
        color: '#ffffff',
      });
    });
  });

  describe('location rendering', () => {
    it('renders location text with airplane icon when location is provided', () => {
      render(<ProviderInfo {...defaultProps} location="Bogotá" />);

      expect(screen.getByText(/Bogotá/)).toBeInTheDocument();
      // The airplane icon SVG should be present
      const svgs = document.querySelectorAll('svg');
      // At least one svg should be the airplane icon (plus the rating star)
      expect(svgs.length).toBeGreaterThanOrEqual(2);
    });

    it('renders location with > arrow', () => {
      render(<ProviderInfo {...defaultProps} location="Bogotá" />);
      expect(screen.getByText(/Bogotá/)).toBeInTheDocument();
      expect(screen.getByText(/>/)).toBeInTheDocument();
    });

    it('does not render location section when location is not provided', () => {
      render(<ProviderInfo {...defaultProps} />);
      expect(screen.queryByText(/Bogotá/)).not.toBeInTheDocument();
    });
  });

  describe('rating display', () => {
    it('renders the rating value', () => {
      render(<ProviderInfo {...defaultProps} />);

      expect(screen.getByText('4.5')).toBeInTheDocument();
    });

    it('renders rating with aria-label', () => {
      render(<ProviderInfo {...defaultProps} />);

      const ratingEl = screen.getByRole('img', { name: /Rating: 4.5 out of 5/ });
      expect(ratingEl).toBeInTheDocument();
    });
  });

  describe('className prop', () => {
    it('applies custom className', () => {
      const { container } = render(
        <ProviderInfo {...defaultProps} className="custom-provider" />
      );

      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveClass('custom-provider');
    });
  });

  describe('full rendering', () => {
    it('renders all elements when all props are given', () => {
      render(
        <ProviderInfo
          name="hertz"
          displayName="Hertz"
          rating={4.5}
          location="Bogotá"
          logoImage="/images/hertz-logo.png"
          desktopLogoImage="/images/hertz-desktop.png"
          className="full-test"
        />
      );

      const images = screen.getAllByAltText('Hertz');
      expect(images).toHaveLength(2);
      expect(screen.getByText('4.5')).toBeInTheDocument();
      expect(screen.getByText(/Bogotá/)).toBeInTheDocument();
    });
  });
});
