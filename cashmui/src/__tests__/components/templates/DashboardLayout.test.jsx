import React from 'react';
import { render, screen } from '@testing-library/react';
import DashboardLayout from '../../../components/templates/DashboardLayout';

test('should render sidebar, topbar, and main children correctly', () => {
  render(
    <DashboardLayout
      sidebar={<div data-testid="sidebar-slot">Sidebar slot</div>}
      topbar={<div data-testid="topbar-slot">Topbar slot</div>}
    >
      <div data-testid="main-content">Main page content</div>
    </DashboardLayout>
  );

  expect(screen.getByTestId('sidebar-slot')).toBeInTheDocument();
  expect(screen.getByTestId('topbar-slot')).toBeInTheDocument();
  expect(screen.getByTestId('main-content')).toBeInTheDocument();
});


