import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.tsx';

test('renders the button with the click count and increments it on click', async () => {
  render(<App />);
  const button = screen.getByRole('button', { name: 'Click count: 0' });
  expect(button).toBeInTheDocument();

  await userEvent.click(button);

  expect(screen.getByRole('button', { name: 'Click count: 1' })).toBeInTheDocument();
});
