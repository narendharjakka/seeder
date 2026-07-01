import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TopBar from '../../../components/organisms/TopBar';

test('should render child components correctly', () => {
  render(
    <TopBar>
      <div data-testid="child-element">Child Header Content</div>
    </TopBar>
  );
  expect(screen.getByTestId('child-element')).toBeInTheDocument();
  expect(screen.getByText('Child Header Content')).toBeInTheDocument();
});

test('should render user profile with default initials NJ', () => {
  render(<TopBar />);
  expect(screen.getByText('NJ')).toBeInTheDocument();
});

test('should show alert dialog when user profile is clicked', async () => {
  const user = userEvent.setup();
  const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
  render(<TopBar />);
  
  const profileContainer = screen.getByText('NJ').closest('.MuiBox-root');
  expect(profileContainer).toBeInTheDocument();
  await user.click(profileContainer);
  expect(alertSpy).toHaveBeenCalledWith('Profile options coming soon!');
  alertSpy.mockRestore();
});


