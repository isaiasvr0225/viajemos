import React from 'react';
import { render, screen } from '@testing-library/react';
import { Header } from './Header';

jest.mock('next/image', () => {
  const MockImage = (props: React.ImgHTMLAttributes<HTMLImageElement>) => <img {...props} />;
  MockImage.displayName = 'MockImage';
  return { __esModule: true, default: MockImage };
});

jest.mock('next/link', () => {
  const MockLink = ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) => <a href={href} {...props}>{children}</a>;
  MockLink.displayName = 'MockLink';
  return { __esModule: true, default: MockLink };
});

describe('Header', () => {
  it('renders as a <header> element', () => {
    render(<Header />);
    const header = screen.getByRole('banner');
    expect(header).toBeInTheDocument();
  });

  it('renders a logo link with href="/" and aria-label', () => {
    render(<Header />);
    const logoLink = screen.getByLabelText('Viajemos - Inicio');
    expect(logoLink).toBeInTheDocument();
    expect(logoLink).toHaveAttribute('href', '/');
  });

  it('renders the logo image', () => {
    render(<Header />);
    const logoImage = screen.getByAltText('Viajemos');
    expect(logoImage).toBeInTheDocument();
    expect(logoImage).toHaveAttribute('src', '/images/logo.png');
  });

  describe('mobile icons section', () => {
    it('renders the Moneda button with aria-label', () => {
      render(<Header />);
      const monedaButton = screen.getByLabelText('Moneda');
      expect(monedaButton).toBeInTheDocument();
      expect(monedaButton.tagName).toBe('BUTTON');
    });

    it('renders the Colombia button with aria-label', () => {
      render(<Header />);
      const colombiaButtons = screen.getAllByRole('button', { name: 'Colombia' });
      expect(colombiaButtons.length).toBeGreaterThanOrEqual(1);
      expect(colombiaButtons[0].tagName).toBe('BUTTON');
    });

    it('renders the Usuario button with aria-label', () => {
      render(<Header />);
      const usuarioButton = screen.getByLabelText('Usuario');
      expect(usuarioButton).toBeInTheDocument();
      expect(usuarioButton.tagName).toBe('BUTTON');
    });
  });

  describe('desktop navigation', () => {
    it('renders a nav with aria-label="Main navigation"', () => {
      render(<Header />);
      const nav = screen.getByRole('navigation', { name: 'Main navigation' });
      expect(nav).toBeInTheDocument();
    });

    it('renders the COP nav item', () => {
      render(<Header />);
      expect(screen.getByText('COP')).toBeInTheDocument();
    });

    it('renders the Español nav item', () => {
      render(<Header />);
      expect(screen.getByText('Español')).toBeInTheDocument();
    });

    it('renders the Iniciar Sesión nav item', () => {
      render(<Header />);
      expect(screen.getByText('Iniciar Sesión')).toBeInTheDocument();
    });

    it('renders the Ayuda nav item', () => {
      render(<Header />);
      expect(screen.getByText('Ayuda')).toBeInTheDocument();
    });

    it('renders the login link with href="/login"', () => {
      render(<Header />);
      const loginLink = screen.getByText('Iniciar Sesión').closest('a');
      expect(loginLink).toHaveAttribute('href', '/login');
    });

    it('renders the help link with href="/help"', () => {
      render(<Header />);
      const helpLink = screen.getByText('Ayuda').closest('a');
      expect(helpLink).toHaveAttribute('href', '/help');
    });
  });

  it('applies the className prop', () => {
    render(<Header className="custom-class" />);
    const header = screen.getByRole('banner');
    expect(header.className).toContain('custom-class');
  });
});
