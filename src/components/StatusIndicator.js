import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useEffect, useRef } from 'react';

const StatusIndicator = ({ state, transcript }) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (state === 'listening' || state === 'awake') {
      // Pulsing animation for listening states
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [state, pulseAnim]);

  const getStatusColor = () => {
    switch (state) {
      case 'idle': return '#cccccc';
      case 'listening': return '#007AFF';
      case 'awake': return '#34C759';
      case 'processing': return '#FF9500';
      case 'result': return '#34C759';
      case 'error': return '#FF3B30';
      default: return '#cccccc';
    }
  };

  const getStatusText = () => {
    switch (state) {
      case 'idle': return 'Ready - Tap to start listening';
      case 'listening': return 'Listening for wake word...';
      case 'awake': return 'Awake! Speak your command';
      case 'processing': return 'Processing your command...';
      case 'result': return 'Command received';
      case 'error': return 'Error occurred';
      default: return 'Unknown state';
    }
  };

  return (
    <View style={styles.container}>
      <Animated.View 
        style={[
          styles.indicator,
          { 
            backgroundColor: getStatusColor(),
            transform: [{ scale: pulseAnim }]
          }
        ]} 
      />
      <Text style={styles.statusText}>{getStatusText()}</Text>
      {transcript ? (
        <Text style={styles.transcriptText}>{transcript}</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
  },
  indicator: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
  },
  statusText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 10,
  },
  transcriptText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 10,
    fontStyle: 'italic',
  },
});

export default StatusIndicator;