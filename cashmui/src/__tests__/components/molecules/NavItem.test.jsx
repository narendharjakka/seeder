import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NavItem from '../../../components/molecules/NavItem';

// Mock Icon component
const MockIcon = () => <span data-testid="mock-icon">Icon</span>;

test('should render label and icon correctly', () => {
  render(
    <NavItem
      label="Test Label"
      icon={MockIcon}
      selected={false}
      onClick={() => {}}
    />
  );
  expect(screen.getByText('Test Label')).toBeInTheDocument();
  expect(screen.getByTestId('mock-icon')).toBeInTheDocument();
});

test('should call onClick handler when clicked', async () => {
  const user = userEvent.setup();
  const handleClick = vi.fn();
  render(
    <NavItem
      label="Clickable Item"
      icon={MockIcon}
      selected={false}
      onClick={handleClick}
    />
  );
  
  const button = screen.getByRole('button');
  await user.click(button);
  expect(handleClick).toHaveBeenCalledTimes(1);
});

test('should apply selection styles when selected is true', () => {
  render(
    <NavItem
      label="Selected Item"
      icon={MockIcon}
      selected={true}
      onClick={() => {}}
    />
  );
  const button = screen.getByRole('button');
  expect(button).toHaveClass('Mui-selected');
});

test('should not apply selection styles when selected is false', () => {
  render(
    <NavItem
      label="Unselected Item"
      icon={MockIcon}
      selected={false}
      onClick={() => {}}
    />
  );
  const button = screen.getByRole('button');
  expect(button).not.toHaveClass('Mui-selected');
});


