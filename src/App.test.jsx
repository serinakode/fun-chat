import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders the chat app', () => {
  const { getByText } = render(<App />);
  const linkElement = getByText('Chat app');
  expect(linkElement).toBeInTheDocument();
});
