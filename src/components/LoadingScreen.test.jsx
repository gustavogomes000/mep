import { render, screen, fireEvent } from '@testing-library/react';
import LoadingScreen from './LoadingScreen';
import React from 'react';

// Mock getPhotoUrl since it relies on supabase env
jest.mock('@/lib/supabase', () => ({
  getPhotoUrl: (num) => `https://mock-supabase.co/foto-${num}.jpeg`,
}));

describe('LoadingScreen Component', () => {
  test('renders "Quem está assistindo?" profile selector screen initially', () => {
    const mockOnFinished = jest.fn();
    render(<LoadingScreen onFinished={mockOnFinished} />);
    
    expect(screen.getByText('Quem está assistindo?')).toBeInTheDocument();
    expect(screen.getByText('Marcos')).toBeInTheDocument();
    expect(screen.getByText('Paula')).toBeInTheDocument();
  });

  test('clicking a profile card triggers phase transition', () => {
    const mockOnFinished = jest.fn();
    
    // Mock window.dispatchEvent
    const originalDispatchEvent = window.dispatchEvent;
    window.dispatchEvent = jest.fn();

    render(<LoadingScreen onFinished={mockOnFinished} />);
    
    const marcosProfile = screen.getByText('Marcos');
    fireEvent.click(marcosProfile);
    
    // It should dispatch the startLoveMusic custom event
    expect(window.dispatchEvent).toHaveBeenCalledWith(
      expect.any(CustomEvent)
    );
    expect(window.dispatchEvent.mock.calls[0][0].type).toBe('startLoveMusic');

    // Clean up
    window.dispatchEvent = originalDispatchEvent;
  });
});
