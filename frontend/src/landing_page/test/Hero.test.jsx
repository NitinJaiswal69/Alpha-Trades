import '@testing-library/jest-dom';
import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Hero from '../home/Hero';

describe('Hero', () => {
  test('shows image and buttons', () => {
    render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>
    );

    expect(
      screen.getByAltText('Alpha portfolio dashboard on desktop and mobile')
    ).toBeInTheDocument();

    expect(screen.getByText('Start investing')).toHaveAttribute(
      'href',
      '/signup'
    );

    expect(screen.getByText('Explore products')).toHaveAttribute(
      'href',
      '/product'
    );
  });
});