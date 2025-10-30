import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import VoiceWakeUp from './components/VoiceWakeUp';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Voice Wake-Up Demo</Text>
        <Text style={styles.subtitle}>Say "Hey Assistant" to wake up</Text>
      </View>
      <VoiceWakeUp />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
  },
});