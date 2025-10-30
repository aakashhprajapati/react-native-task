import { useState, useEffect, useCallback } from 'react';
import { Audio } from 'expo-av';
import * as Speech from 'expo-speech';

const WAKE_WORD = 'hey assistant';

export const useVoiceRecognition = () => {
  const [state, setState] = useState('idle'); // idle, listening, awake, processing, result, error
  const [transcript, setTranscript] = useState('');
  const [command, setCommand] = useState('');
  const [error, setError] = useState('');

  // Initialize audio permissions and recording
  useEffect(() => {
    const initializeAudio = async () => {
      try {
        await Audio.requestPermissionsAsync();
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: true,
          playsInSilentModeIOS: true,
          shouldDuckAndroid: true,
          playThroughEarpieceAndroid: false,
        });
      } catch (err) {
        setError('Audio permissions failed');
        setState('error');
      }
    };

    initializeAudio();
  }, []);

  const startListening = useCallback(async () => {
    try {
      setState('listening');
      setTranscript('');
      setError('');
      
      // In a real app, you'd use continuous speech recognition here
      // For this demo, we'll simulate the process
      console.log('Starting voice listening...');
      
    } catch (err) {
      setError('Failed to start listening');
      setState('error');
    }
  }, []);

  const stopListening = useCallback(() => {
    setState('idle');
    setTranscript('');
  }, []);

  const processVoiceInput = useCallback((text) => {
    if (!text) return;

    const lowerText = text.toLowerCase().trim();
    
    // Check for wake word
    if (lowerText.includes(WAKE_WORD) && state !== 'awake') {
      setState('awake');
      setTranscript(`Wake word detected: "${WAKE_WORD}"`);
      
      // Speak confirmation
      Speech.speak('I\'m listening', { language: 'en' });
      return;
    }

    // If awake, capture the command
    if (state === 'awake' && !lowerText.includes(WAKE_WORD)) {
      setState('processing');
      setCommand(text);
      
      // Simulate processing delay
      setTimeout(() => {
        setState('result');
        setTranscript(`Command: ${text}`);
      }, 1000);
    }
  }, [state]);

  // Simulate voice input for demo purposes
  const simulateVoiceInput = useCallback((text) => {
    if (state === 'listening' || state === 'awake') {
      processVoiceInput(text);
    }
  }, [state, processVoiceInput]);

  const reset = useCallback(() => {
    setState('idle');
    setTranscript('');
    setCommand('');
    setError('');
  }, []);

  return {
    state,
    transcript,
    command,
    error,
    startListening,
    stopListening,
    simulateVoiceInput, // For demo/testing
    processVoiceInput,
    reset,
    wakeWord: WAKE_WORD,
  };
};