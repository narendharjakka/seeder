import React from 'react';
import { render } from '@testing-library/react';
import CashAcceleration from '../../pages/CashAcceleration';

test('should render properly', () => {
  const { container } = render(<CashAcceleration />);
  const mainBox = container.firstChild;
  expect(mainBox).toBeInTheDocument();
});


