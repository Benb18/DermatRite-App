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
  wizard: 'Wizard',
  browse: 'Browse',
  help: 'Help',
  about: 'About',
};

// Bottom bar with the same four places as the current DermaRite app: Home, Wizard, Browse, Help.
// About opens from the home screen, as in the current app.
const tabs: { screen: ScreenName; label: string; mark: string }[] = [
  { screen: 'home', label: 'Home', mark: '⌂' },
  { screen: 'wizard', label: 'Wizard', mark: '→' },
  { screen: 'browse', label: 'Browse', mark: '☰' },
  { screen: 'help', label: 'Help', mark: '?' },
];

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
            <Text accessibilityRole="header" style={styles.headerTitle}>
              {titles[screen]}
            </Text>
            <Text style={styles.headerBrand}>DermaRite Medical</Text>
          </View>
          {screen === 'wizard' ? <WizardScreen /> : null}
          {screen === 'browse' ? <BrowseScreen /> : null}
          {screen === 'help' || screen === 'about' ? <InfoScreen kind={screen} /> : null}
        </View>
      )}
      <View style={styles.tabBar} accessibilityRole="tablist">
        {tabs.map((tab) => {
          const active = tab.screen === screen;
          return (
            <Pressable
              key={tab.screen}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={tab.label}
              onPress={() => setScreen(tab.screen)}
              style={styles.tab}
            >
              <View style={[styles.tabMark, active ? styles.tabMarkActive : null]}>
                <Text style={[styles.tabMarkText, active ? styles.tabMarkTextActive : null]}>{tab.mark}</Text>
              </View>
              <Text style={[styles.tabLabel, active ? styles.tabLabelActive : null]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>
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
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  headerTitle: { color: theme.text, fontSize: 28, fontWeight: '700' },
  headerBrand: { color: theme.accent, fontSize: 15, fontWeight: '600', marginBottom: 4 },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 8,
    paddingBottom: 24,
    backgroundColor: theme.surface,
    borderTopWidth: 1,
    borderTopColor: theme.border,
  },
  tab: { alignItems: 'center', minWidth: 64, minHeight: 44 },
  tabMark: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabMarkActive: { backgroundColor: theme.primary, borderColor: theme.primary },
  tabMarkText: { color: theme.muted, fontSize: 18 },
  tabMarkTextActive: { color: '#FFFFFF' },
  tabLabel: { color: theme.muted, fontSize: 12, marginTop: 4 },
  tabLabelActive: { color: theme.primary, fontWeight: '600' },
});
