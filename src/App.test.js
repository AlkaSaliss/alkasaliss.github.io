import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

jest.mock('@iconify/react', () => ({ Icon: () => null }));
jest.mock('./components/Home/HomePage', () => () => 'Home page');
jest.mock('./components/resume/Resume', () => () => 'Resume page');
jest.mock('./components/dataviz/DataViz', () => () => 'Data Viz page');
jest.mock('./components/computervision/ComputerVision', () => () => 'Computer Vision page');
jest.mock('./components/nlp/NLP', () => () => 'NLP page');

test('navigates between home, resume, and projects', async () => {
  window.history.replaceState({}, '', '/');
  render(<App />);
  expect(screen.getByText('Home page')).toBeInTheDocument();

  userEvent.click(screen.getByRole('link', { name: 'Resume' }));
  expect(await screen.findByText('Resume page')).toBeInTheDocument();
  expect(window.location.pathname).toBe('/resume');

  userEvent.click(screen.getByRole('button', { name: 'Projects' }));
  userEvent.click(screen.getByRole('link', { name: 'NLP' }));
  expect(await screen.findByText('NLP page')).toBeInTheDocument();
  expect(window.location.pathname).toBe('/projects/nlp');

  userEvent.click(screen.getByRole('link', { name: 'Portfolio Mahamadou' }));
  expect(await screen.findByText('Home page')).toBeInTheDocument();
  expect(window.location.pathname).toBe('/');
});
