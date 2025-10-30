import React from 'react';
import { View, Text, Animated } from 'react-native';
import { styles } from '../styles/styles';

const StatusDisplay = ({ status, lastCommand, error, wakeWord }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'idle': return '#8e8e93';
      case 'listening': return '#007AFF';
      case 'awake': return '#34c759';
      case 'processing': return '#ff9500';
      case 'result': return '#5856d6';
      case 'error': return '#ff3b30';
      default: return '#8e8e93';
    }
  };

  const getStatusMessage = () => {
    switch (status) {
      case 'idle': return 'Ready - Tap Start Listening';
      case 'listening': return `Listening for wake word: "${wakeWord}"`;
      case 'awake': return 'Awake! Speak your command now...';
      case 'processing': return 'Processing your command...';
      case 'result': return 'Command received!';
      case 'error': return 'Error occurred';
      default: return 'Unknown status';
    }
  };

  return (
    <View style={styles.statusContainer}>
      <View style={[styles.statusIndicator, { backgroundColor: getStatusColor() }]}>
        <Text style={styles.statusText}>{status.toUpperCase()}</Text>
      </View>
      
      <Text style={styles.statusMessage}>{getStatusMessage()}</Text>

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Error: {error}</Text>
        </View>
      )}

      {lastCommand && status === 'result' && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultLabel}>Your Command:</Text>
          <Text style={styles.resultText}>"{lastCommand}"</Text>
        </View>
      )}

      {/* Visual feedback for listening states */}
      {(status === 'listening' || status === 'awake') && (
        <View style={styles.listeningAnimation}>
          <View style={[styles.pulseDot, styles.pulse1]} />
          <View style={[styles.pulseDot, styles.pulse2]} />
          <View style={[styles.pulseDot, styles.pulse3]} />
        </View>
      )}
    </View>
  );
};

export default StatusDisplay;