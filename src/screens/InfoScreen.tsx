import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { content } from '../data/content';
import { theme } from '../theme';

type Props = { kind: 'help' | 'about' };

// Sections the current app's Help screen covers (owner's screen recording, 11 December 2026).
// The text itself is DermaRite's to supply and approve; none of it is copied here.
const helpSections = [
  'How to use the selection wizard',
  'Dressing change and removal',
  'When to reevaluate the wound',
  'What each wound status means for dressing choice',
  'Wound exudate guide, from none to very heavy',
  'Wound images by wound type',
  'Where to find more information',
];

export function InfoScreen({ kind }: Props) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.body}>
      {kind === 'help' ? (
        <>
          <Text style={styles.text}>
            Help content is pending. DermaRite will supply and approve the text for each section below.
          </Text>
          {helpSections.map((title) => (
            <View key={title} style={styles.section}>
              <Text style={styles.sectionTitle}>{title}</Text>
              <Text style={styles.meta}>Content pending</Text>
            </View>
          ))}
        </>
      ) : (
        <>
          <Text style={styles.title}>DermaRite Medical</Text>
          <Text style={styles.text}>Interactive Wound Dressings Selection Guide</Text>
          <Text style={styles.text}>{content.disclaimer}</Text>
          <Text style={styles.meta}>Content version {content.contentVersion}</Text>
          <Text style={styles.meta}>
            {content.approvedBy ? `Approved by ${content.approvedBy}` : 'Content not yet approved'}
          </Text>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  body: { padding: 16, gap: 12 },
  title: { color: theme.text, fontSize: 22, fontWeight: '600' },
  text: { color: theme.text, fontSize: 16, lineHeight: 23 },
  meta: { color: theme.muted, fontSize: 13 },
  section: {
    backgroundColor: theme.surface,
    borderColor: theme.border,
    borderWidth: 1,
    borderRadius: 10,
    padding: 16,
    gap: 4,
  },
  sectionTitle: { color: theme.text, fontSize: 16, fontWeight: '600' },
});
