import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Auth } from './Auth';
import React from 'react';

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual as any,
    useNavigate: () => mockNavigate,
  };
});

// Mock Supabase service
vi.mock('../lib/supabase', () => ({
  signInWithEmail: vi.fn(() => Promise.resolve({ data: {}, error: null })),
  signUpWithEmail: vi.fn(() => Promise.resolve({ data: {}, error: null })),
  signInWithGoogle: vi.fn(() => Promise.resolve({ data: {}, error: null })),
}));

describe('Auth Page Integration', () => {
  const renderAuth = () => render(
    <MemoryRouter initialEntries={['/auth']}>
      <Routes>
        <Route path="/auth" element={<Auth />} />
      </Routes>
    </MemoryRouter>
  );

  it('renders login view by default', () => {
    renderAuth();
    expect(screen.getByText('Welcome back')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument();
  });

  it('toggles between sign up and sign in', () => {
    renderAuth();
    
    // Switch to sign up
    fireEvent.click(screen.getByText('Sign up'));
    expect(screen.getByText('Create your account')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sign Up' })).toBeInTheDocument();
    expect(screen.getByLabelText('Username')).toBeInTheDocument();
    
    // Switch back to sign in
    fireEvent.click(screen.getByText('Sign in'));
    expect(screen.getByText('Welcome back')).toBeInTheDocument();
    expect(screen.queryByLabelText('Username')).not.toBeInTheDocument();
  });

  it('navigates to dashboard on form submit', async () => {
    renderAuth();
    
    fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password123' } });
    
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));
    
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
    });
  });
});
