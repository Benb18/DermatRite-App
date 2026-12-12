import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';

export type ScreenName = 'home' | 'wizard' | 'browse' | 'help' | 'about';

type Props = { onNavigate: (screen: ScreenName) => void };

const items: { screen: ScreenName; label: string }[] = [
  { screen: 'wizard', label: 'Selection Wizard' },
  { screen: 'browse', label: 'Browse Products' },
  { screen: 'help', label: 'Help' },
  { screen: 'about', label: 'About' },
];

export function HomeScreen({ onNavigate }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.brand}>DermaRite Medical</Text>
        <Text style={styles.title}>Wound Dressings Selection Guide</Text>
        <Text style={styles.subtitle}>Draft build - content pending approval</Text>
      </View>
      <View style={styles.menu}>
        {items.map((item) => (
          <Pressable
            key={item.screen}
            accessibilityRole="button"
            style={styles.button}
            onPress={() => onNavigate(item.screen)}
          >
            <Text style={styles.buttonText}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  hero: { backgroundColor: theme.primary, padding: 32, paddingTop: 72 },
  brand: { color: '#FFFFFF', fontSize: 30, fontWeight: '700', marginBottom: 8 },
  title: { color: '#FFFFFF', fontSize: 20, fontWeight: '600' },
  subtitle: { color: '#FFFFFF', fontSize: 14, marginTop: 8, opacity: 0.85 },
  menu: { padding: 16, gap: 12 },
  button: {
    backgroundColor: theme.surface,
    borderColor: theme.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 18,
    minHeight: 56,
    justifyContent: 'center',
  },
  buttonText: { color: theme.text, fontSize: 17, fontWeight: '500' },
});
