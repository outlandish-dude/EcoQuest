import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Input } from './Input';
import React from 'react';

describe('Input Component', () => {
  it('renders input with label correctly', () => {
    render(<Input label="Email" placeholder="Enter email" />);
    
    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter email')).toBeInTheDocument();
  });

  it('displays error message when error prop is provided', () => {
    render(<Input label="Password" error="Password is too short" />);
    
    expect(screen.getByText('Password is too short')).toBeInTheDocument();
  });

  it('handles user typing', () => {
    const handleChange = vi.fn();
    render(<Input label="Name" onChange={handleChange} />);
    
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'John' } });
    
    expect(handleChange).toHaveBeenCalledTimes(1);
    // Since it's uncontrolled in this test (no value prop), its internal value updates natively.
    expect(input).toHaveValue('John');
  });
});
