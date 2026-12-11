import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BrowseScreen } from './src/screens/BrowseScreen';
import { HomeScreen, type ScreenName } from './src/screens/HomeScreen';
import { InfoScreen } from './src/screens/InfoScreen';
import { WizardScreen } from './src/screens/WizardScreen';
import { theme } from './src/theme';

const titles: Record<ScreenName, string> = {
  home: '',
  wizard: 'Selection Wizard',
  browse: 'Browse Products',
  help: 'Help',
  about: 'About',
};

// Simple in-memory navigation for the skeleton. Move to Expo Router when real screens are built.
export default function App() {
  const [screen, setScreen] = useState<ScreenName>('home');

  return (
    <View style={styles.app}>
      <StatusBar style={screen === 'home' ? 'light' : 'dark'} />
      {screen === 'home' ? (
        <HomeScreen onNavigate={setScreen} />
      ) : (
        <View style={styles.app}>
          <View style={styles.header}>
            <Pressable accessibilityRole="button" onPress={() => setScreen('home')} style={styles.back}>
              <Text style={styles.backText}>Home</Text>
            </Pressable>
            <Text style={styles.headerTitle}>{titles[screen]}</Text>
          </View>
          {screen === 'wizard' ? <WizardScreen /> : null}
          {screen === 'browse' ? <BrowseScreen /> : null}
          {screen === 'help' || screen === 'about' ? <InfoScreen kind={screen} /> : null}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: theme.background },
  header: {
    paddingTop: 56,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: theme.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  back: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  backText: { color: theme.primary, fontSize: 16, fontWeight: '500' },
  headerTitle: { color: theme.text, fontSize: 24, fontWeight: '600' },
});
