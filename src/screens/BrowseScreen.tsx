import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { content } from '../data/content';
import { theme } from '../theme';

export function BrowseScreen() {
  const [query, setQuery] = useState('');

  const categories = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return content.categories;
    return content.categories.filter((category) => category.name.toLowerCase().includes(term));
  }, [query]);

  return (
    <View style={styles.container}>
      <TextInput
        accessibilityLabel="Search categories"
        placeholder="Search"
        placeholderTextColor={theme.muted}
        value={query}
        onChangeText={setQuery}
        style={styles.search}
      />
      <FlatList
        data={categories}
        keyExtractor={(category) => category.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>No categories match your search.</Text>}
        renderItem={({ item }) => {
          const count = content.products.filter((product) => product.categoryId === item.id).length;
          return (
            <View style={styles.row}>
              <Text style={styles.rowTitle}>{item.name}</Text>
              <Text style={styles.rowMeta}>{count === 0 ? 'Products pending' : `${count} products`}</Text>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  search: {
    margin: 16,
    marginBottom: 8,
    paddingHorizontal: 14,
    minHeight: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: theme.border,
    backgroundColor: theme.surface,
    color: theme.text,
    fontSize: 16,
  },
  list: { paddingHorizontal: 16, paddingBottom: 24, gap: 8 },
  row: {
    backgroundColor: theme.surface,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 14,
  },
  rowTitle: { color: theme.text, fontSize: 16, fontWeight: '500' },
  rowMeta: { color: theme.muted, fontSize: 13, marginTop: 4 },
  empty: { color: theme.muted, fontSize: 15, padding: 16 },
});
