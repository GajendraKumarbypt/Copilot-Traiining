import React from 'react';
import { render } from '@testing-library/react';

// Stub WeatherWidget to avoid network calls when rendering App
jest.mock('../components/WeatherWidget.jsx', () => () => <div data-testid="stub">stub</div>);

test('App renders without crashing', () => {
  const App = require('../App.jsx').default;
  const { getAllByTestId } = render(<App />);
  expect(getAllByTestId('stub').length).toBeGreaterThan(0);
});
