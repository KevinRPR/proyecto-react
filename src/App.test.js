import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the greeting', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Hola mundo' })).toBeInTheDocument();
});
