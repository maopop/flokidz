import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import App from './App';

describe('App', () => {
  it('affiche le titre et le bandeau de version de test', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Flokiz' })).toBeInTheDocument();
    expect(screen.getByText('Version development')).toBeInTheDocument();
  });
});
