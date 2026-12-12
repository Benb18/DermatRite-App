import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { content } from '../data/content';
import type { SiteProduct } from '../data/siteCatalog';
import type { WizardQuestion } from '../data/types';
import { recommendedProducts, siteIndicationMatches, type Answers } from '../data/wizard';
import { theme } from '../theme';
import { ProductDetails } from './BrowseScreen';

// Same flow as the current DermaRite app: one screen with a block per wound attribute,
// Next shows the results, Back returns with the answers kept.
// Changes from the current app: nothing is pre-selected, so Next is enabled only when every block
// has an answer; every colour has a text label; touch targets are at least 44 points.
export function WizardScreen() {
  const { questions } = content.wizard;
  const [answers, setAnswers] = useState<Answers>({});
  const [open, setOpen] = useState<string | null>(questions[0]?.id ?? null);
  const [showResults, setShowResults] = useState(false);
  const [product, setProduct] = useState<SiteProduct | null>(null);

  if (questions.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.notice}>The wizard has no questions yet.</Text>
      </View>
    );
  }

  if (product) return <ProductDetails product={product} onBack={() => setProduct(null)} />;

  if (showResults) {
    return (
      <Results
        answers={answers}
        onBack={() => setShowResults(false)}
        onOpenProduct={setProduct}
      />
    );
  }

  const answered = questions.filter((question) => answers[question.id] !== undefined).length;
  const complete = answered === questions.length;

  const choose = (question: WizardQuestion, optionId: string) => {
    const nextAnswers = { ...answers, [question.id]: optionId };
    setAnswers(nextAnswers);
    const nextOpen = questions.find((item) => nextAnswers[item.id] === undefined);
    setOpen(nextOpen ? nextOpen.id : null);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.progress}>
          {answered} of {questions.length} answered
        </Text>
        {questions.map((question) => {
          const selected = question.options.find((option) => option.id === answers[question.id]);
          const expanded = open === question.id;
          return (
            <View key={question.id} style={[styles.block, selected && !expanded ? styles.blockDone : null]}>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ expanded }}
                accessibilityLabel={`${question.title}, ${selected ? selected.label : 'not answered'}`}
                onPress={() => setOpen(expanded ? null : question.id)}
                style={styles.blockHeader}
              >
                <View style={styles.blockText}>
                  <Text style={styles.blockTitle}>{question.title}</Text>
                  <Text style={selected ? styles.blockValue : styles.blockEmpty}>
                    {selected ? selected.label : 'Choose one'}
                  </Text>
                </View>
                <Text style={styles.blockIcon}>{expanded ? '−' : selected ? '✓' : '+'}</Text>
              </Pressable>
              {expanded ? (
                <View style={styles.options}>
                  {question.options.map((option) => {
                    const isSelected = option.id === answers[question.id];
                    return (
                      <Pressable
                        key={option.id}
                        accessibilityRole="radio"
                        accessibilityState={{ selected: isSelected }}
                        onPress={() => choose(question, option.id)}
                        style={[styles.chip, isSelected ? styles.chipSelected : null]}
                      >
                        {option.swatch ? <View style={[styles.swatch, { backgroundColor: option.swatch }]} /> : null}
                        <Text style={[styles.chipText, isSelected ? styles.chipTextSelected : null]}>
                          {option.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              ) : null}
            </View>
          );
        })}
        {answered > 0 ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              setAnswers({});
              setOpen(questions[0].id);
            }}
            style={styles.reset}
          >
            <Text style={styles.resetText}>Start over</Text>
          </Pressable>
        ) : null}
      </ScrollView>
      <View style={styles.footer}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !complete }}
          disabled={!complete}
          onPress={() => setShowResults(true)}
          style={[styles.next, complete ? null : styles.nextDisabled]}
        >
          <Text style={styles.nextText}>{complete ? 'See dressing options' : 'Answer every block to continue'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

function Results({
  answers,
  onBack,
  onOpenProduct,
}: {
  answers: Answers;
  onBack: () => void;
  onOpenProduct: (product: SiteProduct) => void;
}) {
  const approved = recommendedProducts(content, answers);
  const hasRules = content.wizard.rules.length > 0;
  const preview = hasRules ? [] : siteIndicationMatches(answers.woundType);
  const woundType = content.wizard.questions
    .find((question) => question.id === 'woundType')
    ?.options.find((option) => option.id === answers.woundType)?.label;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.body}>
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.reset}>
        <Text style={styles.resetText}>Back to the wizard</Text>
      </Pressable>
      <Text accessibilityRole="header" style={styles.title}>
        Results
      </Text>
      {hasRules ? (
        <>
          <ResultGroup title="Best matches" products={approved.best.map((item) => item.name)} />
          <ResultGroup title="Others" products={approved.other.map((item) => item.name)} />
          {approved.best.length + approved.other.length === 0 ? (
            <Text style={styles.notice}>No products match these answers.</Text>
          ) : null}
        </>
      ) : (
        <>
          <Text style={styles.draft}>
            Selection rules are pending DermaRite clinical approval. As a draft preview only, these are
            the products whose page on dermaritemedical.com lists {woundType ?? 'this wound type'} under
            indications. This is not a recommendation.
          </Text>
          {preview.length === 0 ? (
            <Text style={styles.notice}>No product page lists this wound type.</Text>
          ) : (
            preview.map((item) => (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                onPress={() => onOpenProduct(item)}
                style={styles.resultRow}
              >
                <Text style={styles.resultText}>{item.name}</Text>
              </Pressable>
            ))
          )}
        </>
      )}
      <Text style={styles.disclaimer}>{content.disclaimer}</Text>
    </ScrollView>
  );
}

function ResultGroup({ title, products }: { title: string; products: string[] }) {
  if (products.length === 0) return null;
  return (
    <View>
      <Text accessibilityRole="header" style={styles.groupTitle}>
        {title}
      </Text>
      {products.map((name) => (
        <View key={name} style={styles.resultRow}>
          <Text style={styles.resultText}>{name}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  body: { padding: 16, gap: 12, paddingBottom: 32 },
  progress: { color: theme.muted, fontSize: 13 },
  title: { color: theme.text, fontSize: 24, fontWeight: '600' },
  notice: { color: theme.muted, fontSize: 16, lineHeight: 23, padding: 16 },
  draft: {
    color: theme.text,
    backgroundColor: theme.field,
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    lineHeight: 20,
  },
  block: {
    backgroundColor: theme.surface,
    borderColor: theme.border,
    borderWidth: 1,
    borderRadius: 12,
  },
  blockDone: { borderColor: theme.accent },
  blockHeader: { flexDirection: 'row', alignItems: 'center', padding: 16, minHeight: 60 },
  blockText: { flex: 1 },
  blockTitle: { color: theme.text, fontSize: 16, fontWeight: '600' },
  blockValue: { color: theme.text, fontSize: 14, marginTop: 2 },
  blockEmpty: { color: theme.muted, fontSize: 14, marginTop: 2 },
  blockIcon: { color: theme.primary, fontSize: 20, width: 28, textAlign: 'center' },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 16, paddingBottom: 16 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: theme.border,
    backgroundColor: theme.surface,
  },
  chipSelected: { borderColor: theme.primary, backgroundColor: theme.primary },
  chipText: { color: theme.text, fontSize: 15 },
  chipTextSelected: { color: '#FFFFFF', fontWeight: '600' },
  swatch: { width: 18, height: 18, borderRadius: 9, borderWidth: 1, borderColor: theme.border },
  reset: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' },
  resetText: { color: theme.primary, fontSize: 16, fontWeight: '500' },
  footer: { padding: 16, borderTopWidth: 1, borderTopColor: theme.border, backgroundColor: theme.surface },
  next: { backgroundColor: theme.primary, borderRadius: 12, minHeight: 52, alignItems: 'center', justifyContent: 'center' },
  nextDisabled: { opacity: 0.45 },
  nextText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  groupTitle: { color: theme.primary, fontSize: 17, fontWeight: '600', marginTop: 8, marginBottom: 8 },
  resultRow: {
    backgroundColor: theme.surface,
    borderColor: theme.border,
    borderWidth: 1,
    borderRadius: 10,
    padding: 16,
    minHeight: 52,
    justifyContent: 'center',
    marginBottom: 8,
  },
  resultText: { color: theme.text, fontSize: 16 },
  disclaimer: { color: theme.muted, fontSize: 13, lineHeight: 19, marginTop: 16 },
});
