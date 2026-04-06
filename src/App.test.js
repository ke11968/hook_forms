import { render, screen } from '@testing-library/react';
import App from './App';

test('renders registration title', () => {
  render(<App />);
  const titleElement = screen.getByText(/регистрация/i);
  expect(titleElement).toBeInTheDocument();
});
