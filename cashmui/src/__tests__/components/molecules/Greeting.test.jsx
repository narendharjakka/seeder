import { render, screen } from '@testing-library/react';
import Greeting from '../../../components/molecules/Greeting';

test('should display Good morning between 5:00 and 11:59', () => {
  vi.useFakeTimers();
  const date = new Date(2026, 6, 1, 8, 30); // 8:30 AM
  vi.setSystemTime(date);
  render(<Greeting />);
  expect(screen.getByText(/Good morning/i)).toBeInTheDocument();
  expect(screen.getByText(/July 1, 2026/i)).toBeInTheDocument();
  vi.useRealTimers();
});

test('should display Good afternoon between 12:00 and 16:59', () => {
  vi.useFakeTimers();
  const date = new Date(2026, 6, 1, 14, 0); // 2:00 PM
  vi.setSystemTime(date);
  render(<Greeting />);
  expect(screen.getByText(/Good afternoon/i)).toBeInTheDocument();
  vi.useRealTimers();
});

test('should display Good evening between 17:00 and 21:59', () => {
  vi.useFakeTimers();
  const date = new Date(2026, 6, 1, 18, 15); // 6:15 PM
  vi.setSystemTime(date);
  render(<Greeting />);
  expect(screen.getByText(/Good evening/i)).toBeInTheDocument();
  vi.useRealTimers();
});

test('should display Good night between 22:00 and 4:59', () => {
  vi.useFakeTimers();
  const date = new Date(2026, 6, 1, 23, 45); // 11:45 PM
  vi.setSystemTime(date);
  render(<Greeting />);
  expect(screen.getByText(/Good night/i)).toBeInTheDocument();
  vi.useRealTimers();
});

test('should clear interval on unmount', () => {
  const clearIntervalSpy = vi.spyOn(global, 'clearInterval');
  const { unmount } = render(<Greeting />);
  unmount();
  expect(clearIntervalSpy).toHaveBeenCalled();
});


