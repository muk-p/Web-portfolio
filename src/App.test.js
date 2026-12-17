import { render, screen } from '@testing-library/react';
import App from './App';

test('introduces John before showcasing his projects', () => {
  render(<App />);
  const projectsHeading = screen.getByRole('heading', { name: /projects/i });
  const aboutHeading = screen.getByRole('heading', { name: /a little about me/i });

  expect(screen.getByRole('heading', { name: 'John Mukara', exact: true })).toBeInTheDocument();
  expect(screen.getByText(/Full-Stack Web Developer/)).toBeInTheDocument();
  expect(screen.getAllByText(/third-year Actuarial Science student at the University of Nairobi/i)).toHaveLength(2);
  expect(aboutHeading.compareDocumentPosition(projectsHeading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});

test('shows the requested development stack', () => {
  render(<App />);

  expect(screen.getByText('MySQL/SQL')).toBeInTheDocument();
  expect(screen.getByText('REST APIs')).toBeInTheDocument();
  expect(screen.getByText('M-Pesa webhooks')).toBeInTheDocument();
  expect(screen.getByText('Git/GitHub')).toBeInTheDocument();
});
