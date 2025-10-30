import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import VoiceWakeUp from '../src/components/VoiceWakeUp';

// Mock the hook
jest.mock('../src/hooks/useVoiceRecognition', () => ({
  useVoiceRecognition: () => ({
    state: 'idle',
    transcript: '',
    command: '',
    error: '',
    startListening: jest.fn(),
    stopListening: jest.fn(),
    simulateVoiceInput: jest.fn(),
    reset: jest.fn(),
    wakeWord: 'hey assistant',
  }),
}));

describe('VoiceWakeUp Component', () => {
  it('renders correctly', () => {
    const { getByText } = render(<VoiceWakeUp />);
    
    expect(getByText('Start Listening')).toBeTruthy();
    expect(getByText('Demo Controls (Simulate Voice)')).toBeTruth();
  });

  it('displays wake word in instructions', () => {
    const { getByText } = render(<VoiceWakeUp />);
    
    expect(getByText('Say or tap "hey assistant" to wake up')).toBeTruth();
  });
});