import React from 'react';
import { render } from '@testing-library/react';
import Home from '../../pages/Home';

test('should render properly', () => {
  const { container } = render(<Home />);
  const mainBox = container.firstChild;
  expect(mainBox).toBeInTheDocument();
});


