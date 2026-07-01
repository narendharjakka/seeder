import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useNavigate, useLocation } from 'react-router-dom';
import Sidebar from '../../../components/organisms/Sidebar';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn(),
    useLocation: vi.fn(),
  };
});

const mockNavigate = vi.fn();
vi.mocked(useNavigate).mockReturnValue(mockNavigate);
vi.mocked(useLocation).mockReturnValue({ pathname: '/' });

test('should render navigation items and brand header', () => {
  render(<Sidebar />);
  expect(screen.getByText('Seeder')).toBeInTheDocument();
  expect(screen.getByText('Home')).toBeInTheDocument();
  expect(screen.getByText('Cash Acceleration')).toBeInTheDocument();
  expect(screen.getByText('Watch how to')).toBeInTheDocument();
});

test('should navigate to "/" when Home nav item is clicked', async () => {
  mockNavigate.mockClear();
  const user = userEvent.setup();
  render(<Sidebar />);
  
  const homeButton = screen.getByText('Home');
  await user.click(homeButton);
  expect(mockNavigate).toHaveBeenCalledWith('/');
});

test('should navigate to "/cash" when Cash Acceleration nav item is clicked', async () => {
  mockNavigate.mockClear();
  const user = userEvent.setup();
  render(<Sidebar />);
  
  const cashButton = screen.getByText('Cash Acceleration');
  await user.click(cashButton);
  expect(mockNavigate).toHaveBeenCalledWith('/cash');
});

test('should show alert dialog when "Watch how to" is clicked', async () => {
  const user = userEvent.setup();
  const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
  render(<Sidebar />);
  
  const watchButton = screen.getByText('Watch how to');
  await user.click(watchButton);
  expect(alertSpy).toHaveBeenCalledWith('Watch tutorial coming soon!');
  alertSpy.mockRestore();
});


