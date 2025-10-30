# Voice Wake-Up React Native App

A React Native demonstration app showcasing voice wake-up functionality and voice-based input capture.

## Features

- **Wake Word Detection**: Listens for "hey assistant" to activate
- **Voice Input**: Captures spoken commands after wake-up
- **Visual States**: Clear UI indicators for all states (Idle, Listening, Awake, Processing, Result, Error)
- **Demo Mode**: Simulated voice input for testing without microphone

## Tech Stack

- **React Native** with Expo
- **JavaScript** (no TypeScript)
- **Expo AV** for audio permissions
- **Expo Speech** for text-to-speech
- **Jest** for testing

## Third-Party Libraries

- `expo-av`: Audio recording and playback capabilities
- `expo-speech`: Text-to-speech functionality
- `jest-expo`: Testing utilities for Expo

## Prerequisites

- Node.js 16+ 
- npm or yarn
- Expo CLI
- Android Studio (for Android emulator) or Xcode (for iOS simulator)

## Installation & Setup

1. **Clone and install dependencies:**
   ```bash
   npm install
