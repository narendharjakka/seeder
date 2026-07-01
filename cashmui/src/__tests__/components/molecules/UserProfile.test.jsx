import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import UserProfile from '../../../components/molecules/UserProfile';

test('should render avatar with default initials', () => {
  render(<UserProfile />);
  expect(screen.getByText('NJ')).toBeInTheDocument();
});

test('should render avatar with custom initials', () => {
  render(<UserProfile initials="XX" />);
  expect(screen.getByText('XX')).toBeInTheDocument();
});

test('should call onClick handler when clicked', async () => {
  const user = userEvent.setup();
  const handleClick = vi.fn();
  render(<UserProfile initials="NJ" onClick={handleClick} />);
  
  const profileContainer = screen.getByText('NJ').closest('.MuiBox-root');
  expect(profileContainer).toBeInTheDocument();
  await user.click(profileContainer);
  expect(handleClick).toHaveBeenCalledTimes(1);
});


