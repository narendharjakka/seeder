import React from 'react';
import { render } from '@testing-library/react';
import Logo from '../../../components/atoms/Logo';

test('should render SVG properly without crashing', () => {
  const { container } = render(<Logo />);
  const svgElement = container.querySelector('svg');
  expect(svgElement).toBeInTheDocument();
  expect(svgElement).toHaveAttribute('width', '28');
  expect(svgElement).toHaveAttribute('height', '28');
});


