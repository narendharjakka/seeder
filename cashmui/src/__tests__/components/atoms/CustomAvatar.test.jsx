import React from 'react';
import { render, screen } from '@testing-library/react';
import CustomAvatar from '../../../components/atoms/CustomAvatar';

test('should render with default initials', () => {
  render(<CustomAvatar />);
  expect(screen.getByText('NJ')).toBeInTheDocument();
});

test('should render with custom initials', () => {
  render(<CustomAvatar initials="AB" />);
  expect(screen.getByText('AB')).toBeInTheDocument();
});

test('should apply custom style attributes (sx)', () => {
  const customSx = { marginTop: '10px' };
  const { container } = render(<CustomAvatar sx={customSx} />);
  const avatarElement = container.querySelector('.MuiAvatar-root');
  expect(avatarElement).toBeInTheDocument();
  expect(avatarElement).toHaveStyle('margin-top: 10px');
});


