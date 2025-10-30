import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';
import StatusIndicator from './StatusIndicator';

const VoiceWakeUp = () => {
  const {
    state,
    transcript,
    command,
    error,
    startListening,
    stopListening,
    simulateVoiceInput,
    reset,
    wakeWord,
  } = useVoiceRecognition();

  // Demo commands for testing
  const demoCommands = [
    wakeWord,
    'What time is it?',
    'Set a timer for 5 minutes',
    'What\'s the weather like?',
    'Send a message to John',
  ];

  return (
    <View style={styles.container}>
      <StatusIndicator state={state} transcript={transcript} />
      
      <View style={styles.controls}>
        {state === 'idle' ? (
          <TouchableOpacity style={styles.button} onPress={startListening}>
            <Text style={styles.buttonText}>Start Listening</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.button, styles.stopButton]} onPress={stopListening}>
            <Text style={styles.buttonText}>Stop Listening</Text>
          </TouchableOpacity>
        )}
        
        {(state === 'result' || state === 'error') && (
          <TouchableOpacity style={styles.button} onPress={reset}>
            <Text style={styles.buttonText}>Reset</Text>
          </TouchableOpacity>
        )}
      </View>

      {command && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>Captured Command:</Text>
          <Text style={styles.resultText}>{command}</Text>
        </View>
      )}

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Error: {error}</Text>
        </View>
      )}

      {/* Demo section for testing without actual microphone */}
      <View style={styles.demoSection}>
        <Text style={styles.demoTitle}>Demo Controls (Simulate Voice)</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {demoCommands.map((cmd, index) => (
            <TouchableOpacity
              key={index}
              style={styles.demoButton}
              onPress={() => simulateVoiceInput(cmd)}
              disabled={state === 'idle' || state === 'processing'}
            >
              <Text style={styles.demoButtonText}>{cmd}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.instructions}>
        <Text style={styles.instructionsTitle}>How to use:</Text>
        <Text style={styles.instructionsText}>1. Tap "Start Listening"</Text>
        <Text style={styles.instructionsText}>2. Say or tap "{wakeWord}" to wake up</Text>
        <Text style={styles.instructionsText}>3. Speak your command</Text>
        <Text style={styles.instructionsText}>4. View the result</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    minWidth: 120,
    alignItems: 'center',
  },
  stopButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  resultContainer: {
    backgroundColor: '#E8F5E8',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#34C759',
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: 5,
  },
  resultText: {
    fontSize: 18,
    color: '#1B5E20',
    fontWeight: '500',
  },
  errorContainer: {
    backgroundColor: '#FFE8E6',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#FF3B30',
  },
  errorText: {
    fontSize: 16,
    color: '#C62828',
    fontWeight: '500',
  },
  demoSection: {
    marginBottom: 20,
  },
  demoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  demoButton: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  demoButtonText: {
    fontSize: 14,
    color: '#333',
  },
  instructions: {
    backgroundColor: '#F8F9FA',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  instructionsText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
});

export default VoiceWakeUp;