import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppProviders } from '@/app/providers/AppProviders';
import { LoginForm } from '@/features/auth';

describe('LoginForm', () => {
  it('renders fields and toggles password visibility', () => {
    render(
      <AppProviders>
        <MemoryRouter>
          <LoginForm />
        </MemoryRouter>
      </AppProviders>,
    );

    const passwordInput = screen.getByLabelText(/^password$/i) as HTMLInputElement;
    expect(passwordInput.type).toBe('password');

    fireEvent.click(screen.getByRole('button', { name: /show password/i }));
    expect(passwordInput.type).toBe('text');
  });
});
