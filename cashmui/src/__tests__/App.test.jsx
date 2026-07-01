import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';

test('should render the application with default route and navigate', () => {
  vi.useFakeTimers();
  const date = new Date(2026, 6, 1, 14, 0); // 2:00 PM
  vi.setSystemTime(date);

  render(<App />);

  // 1. Verify Home page content and Greeting is displayed
  expect(screen.getByText('Seeder')).toBeInTheDocument();
  expect(screen.getByText(/Good afternoon/i)).toBeInTheDocument();

  // 2. Click Cash Acceleration link in Sidebar
  const cashNavButton = screen.getByRole('button', { name: /Cash Acceleration/i });
  fireEvent.click(cashNavButton);

  // 3. Verify page header updates to Cash Acceleration header
  expect(screen.getByText('Place to create new cash kicks to run your business')).toBeInTheDocument();

  // 4. Click Home link in Sidebar to go back
  const homeNavButton = screen.getByRole('button', { name: /Home/i });
  fireEvent.click(homeNavButton);

  // 5. Verify it returns to the Greeting view
  expect(screen.getByText(/Good afternoon/i)).toBeInTheDocument();

  vi.useRealTimers();
});


