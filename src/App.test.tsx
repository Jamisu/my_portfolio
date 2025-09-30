import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders Home on /my_portfolio/ route', () => {
  render(
    <MemoryRouter initialEntries={["/my_portfolio/"]}>
      <App />
    </MemoryRouter>
  );

  expect(
    screen.getByText(/Welcome to the Chaotec Portfolio!/i)
  ).toBeInTheDocument();

  expect(
    screen.getByText(/application programmer with thirteen years/i)
  ).toBeInTheDocument();
});
