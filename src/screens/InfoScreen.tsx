import { ScrollView, StyleSheet, Text } from 'react-native';
import { content } from '../data/content';
import { theme } from '../theme';

type Props = { kind: 'help' | 'about' };

export function InfoScreen({ kind }: Props) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.body}>
      {kind === 'help' ? (
        <Text style={styles.text}>Help content is pending. It will be supplied by DermaRite.</Text>
      ) : (
        <>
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
  text: { color: theme.text, fontSize: 16, lineHeight: 23 },
  meta: { color: theme.muted, fontSize: 13 },
});
