import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

describe('App', () => {
  it('shows the five zooming cards', () => {
    render(<App />);
    for (const name of ['Hello World', 'Hobbies', 'About', 'Articles', 'Life']) {
      expect(screen.getByRole('button', { name: `Open ${name}` })).toBeInTheDocument();
    }
  });

  it('opens Hello World with noroom and FCSpot, and goes back', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Open Hello World' }));

    expect(screen.getByRole('heading', { name: 'noroom' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'FCSpot' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /noroom\.app/ })).toHaveAttribute('href', 'https://noroom.app');
    expect(screen.getByRole('link', { name: /fcspot\.app/ })).toHaveAttribute('href', 'https://fcspot.app');

    await user.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: 'Open Hello World' })).toBeInTheDocument();
  });

  it('lists noroom and FCSpot on the resume', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'resume' }));

    const dialog = await screen.findByRole('dialog');
    expect(dialog).toHaveTextContent('Projects');
    expect(dialog).toHaveTextContent('noroom');
    expect(dialog).toHaveTextContent('FCSpot');
    expect(dialog).toHaveTextContent('Lead Software Engineer');
    expect(dialog).toHaveTextContent('University of South Carolina Beaufort');
  });
});
