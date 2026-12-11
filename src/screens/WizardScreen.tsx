import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { content } from '../data/content';
import { recommendedProducts, type Answers } from '../data/wizard';
import { theme } from '../theme';

export function WizardScreen() {
  const [answers, setAnswers] = useState<Answers>({});
  const { questions } = content.wizard;

  if (questions.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.notice}>
          The wizard has no content yet. Its questions and rules will be loaded from the content file
          once DermaRite supplies and approves them.
        </Text>
      </View>
    );
  }

  const next = questions.find((question) => answers[question.id] === undefined);
  const results = next ? [] : recommendedProducts(content, answers);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.body}>
      {next ? (
        <View>
          <Text style={styles.step}>
            Step {Object.keys(answers).length + 1} of {questions.length}
          </Text>
          <Text style={styles.title}>{next.title}</Text>
          {next.options.map((option) => (
            <Pressable
              key={option.id}
              accessibilityRole="button"
              style={styles.option}
              onPress={() => setAnswers({ ...answers, [next.id]: option.id })}
            >
              <Text style={styles.optionText}>{option.label}</Text>
            </Pressable>
          ))}
        </View>
      ) : (
        <View>
          <Text style={styles.title}>Results</Text>
          {results.length === 0 ? (
            <Text style={styles.notice}>No products match these answers.</Text>
          ) : (
            results.map((product) => (
              <View key={product.id} style={styles.option}>
                <Text style={styles.optionText}>{product.name}</Text>
              </View>
            ))
          )}
          <Text style={styles.disclaimer}>{content.disclaimer}</Text>
        </View>
      )}
      {Object.keys(answers).length > 0 ? (
        <Pressable accessibilityRole="button" onPress={() => setAnswers({})} style={styles.reset}>
          <Text style={styles.resetText}>Start over</Text>
        </Pressable>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  body: { padding: 16, gap: 12 },
  step: { color: theme.muted, fontSize: 13, marginBottom: 4 },
  title: { color: theme.text, fontSize: 20, fontWeight: '600', marginBottom: 12 },
  notice: { color: theme.muted, fontSize: 16, lineHeight: 23, padding: 16 },
  option: {
    backgroundColor: theme.surface,
    borderColor: theme.border,
    borderWidth: 1,
    borderRadius: 10,
    padding: 16,
    minHeight: 52,
    justifyContent: 'center',
    marginBottom: 8,
  },
  optionText: { color: theme.text, fontSize: 16 },
  disclaimer: { color: theme.muted, fontSize: 13, lineHeight: 19, marginTop: 16 },
  reset: { alignSelf: 'flex-start', padding: 12 },
  resetText: { color: theme.primary, fontSize: 16, fontWeight: '500' },
});
