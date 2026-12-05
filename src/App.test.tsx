import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  window.scrollTo = jest.fn();
  global.IntersectionObserver = class IntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver;
});

test('renders Disha Shaw portfolio content without legacy placeholders', () => {
  render(<App />);
  expect(screen.getAllByText(/Disha Shaw/i).length).toBeGreaterThan(0);
  expect(screen.getByText(/Vice President — Coding Pundit/i)).toBeInTheDocument();
  expect(screen.getAllByText(/300\+/i).length).toBeGreaterThan(0);
  expect(screen.getByText(/Travel Story/i)).toBeInTheDocument();
  expect(screen.getByText(/Prescripto/i)).toBeInTheDocument();
  expect(screen.queryByText(/Aikaa/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/Yuji Sato/i)).not.toBeInTheDocument();
});
