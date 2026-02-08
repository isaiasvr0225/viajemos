import React from 'react';
import { render, screen } from '@testing-library/react';
import { MainLayout } from './MainLayout';

jest.mock('@/components/organisms', () => ({
  Header: () => <header data-testid="mock-header">Header</header>,
}));

describe('MainLayout', () => {
  it('renders children content', () => {
    render(
      <MainLayout>
        <div data-testid="child-content">Main Content</div>
      </MainLayout>
    );
    expect(screen.getByTestId('child-content')).toBeInTheDocument();
    expect(screen.getByText('Main Content')).toBeInTheDocument();
  });

  it('renders the Header component', () => {
    render(
      <MainLayout>
        <div>Content</div>
      </MainLayout>
    );
    expect(screen.getByTestId('mock-header')).toBeInTheDocument();
  });

  it('renders topContent when provided', () => {
    render(
      <MainLayout topContent={<div data-testid="top-content">Top Bar Content</div>}>
        <div>Content</div>
      </MainLayout>
    );
    expect(screen.getByTestId('top-content')).toBeInTheDocument();
    expect(screen.getByText('Top Bar Content')).toBeInTheDocument();
  });

  it('does not render topContent when not provided', () => {
    render(
      <MainLayout>
        <div>Content</div>
      </MainLayout>
    );
    expect(screen.queryByTestId('top-content')).not.toBeInTheDocument();
  });

  it('renders sidebar when showSidebar is true (default) and sidebar is provided', () => {
    render(
      <MainLayout sidebar={<div data-testid="sidebar">Sidebar Content</div>}>
        <div>Content</div>
      </MainLayout>
    );
    expect(screen.getByTestId('sidebar')).toBeInTheDocument();
    expect(screen.getByText('Sidebar Content')).toBeInTheDocument();
  });

  it('does not render sidebar when showSidebar is false', () => {
    render(
      <MainLayout
        sidebar={<div data-testid="sidebar">Sidebar Content</div>}
        showSidebar={false}
      >
        <div>Content</div>
      </MainLayout>
    );
    expect(screen.queryByTestId('sidebar')).not.toBeInTheDocument();
  });

  it('does not render sidebar when sidebar prop is not provided', () => {
    render(
      <MainLayout>
        <div>Content</div>
      </MainLayout>
    );
    expect(screen.queryByTestId('sidebar')).not.toBeInTheDocument();
  });

  it('renders both sidebar and topContent together', () => {
    render(
      <MainLayout
        topContent={<div data-testid="top-content">Top</div>}
        sidebar={<div data-testid="sidebar">Side</div>}
      >
        <div data-testid="main">Main</div>
      </MainLayout>
    );
    expect(screen.getByTestId('mock-header')).toBeInTheDocument();
    expect(screen.getByTestId('top-content')).toBeInTheDocument();
    expect(screen.getByTestId('sidebar')).toBeInTheDocument();
    expect(screen.getByTestId('main')).toBeInTheDocument();
  });
});
