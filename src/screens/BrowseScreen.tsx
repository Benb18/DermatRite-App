import { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, SectionList, StyleSheet, Text, TextInput, View } from 'react-native';
import { catalogGroups, siteCatalog, type SiteProduct } from '../data/siteCatalog';
import { lineColors, theme } from '../theme';

const draftNotice = `Draft content copied from dermaritemedical.com on ${siteCatalog.readOn}. Not yet approved by DermaRite.`;

export function BrowseScreen() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<SiteProduct | null>(null);

  const sections = useMemo(() => {
    const term = query.trim().toLowerCase();
    return catalogGroups()
      .map((group) => ({
        id: group.id,
        lineId: group.lineId,
        title: group.name,
        data: term
          ? group.products.filter((product) =>
              [product.name, product.shortName, group.name, ...product.sizes.flat()]
                .join(' ')
                .toLowerCase()
                .includes(term),
            )
          : group.products,
      }))
      .filter((section) => section.data.length > 0);
  }, [query]);

  if (selected) return <ProductDetails product={selected} onBack={() => setSelected(null)} />;

  return (
    <View style={styles.container}>
      <Text style={styles.draft}>{draftNotice}</Text>
      <TextInput
        accessibilityLabel="Search products, categories or reorder numbers"
        placeholder="Search by name, category or reorder number"
        placeholderTextColor={theme.muted}
        value={query}
        onChangeText={setQuery}
        style={styles.search}
      />
      <SectionList
        sections={sections}
        keyExtractor={(product) => product.id}
        contentContainerStyle={styles.list}
        stickySectionHeadersEnabled={false}
        ListEmptyComponent={<Text style={styles.empty}>No products match your search.</Text>}
        renderSectionHeader={({ section }) => (
          <View style={[styles.sectionHeader, { backgroundColor: lineColors[section.lineId]?.tint ?? theme.field }]}>
            <View style={[styles.sectionMark, { backgroundColor: lineColors[section.lineId]?.solid ?? theme.accent }]} />
            <Text accessibilityRole="header" style={styles.sectionTitle}>
              {section.title}
            </Text>
            <Text style={styles.sectionCount}>{section.data.length}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <Pressable accessibilityRole="button" style={styles.row} onPress={() => setSelected(item)}>
            {item.images[0] ? (
              <Image
                source={{ uri: item.images[0].src }}
                accessibilityIgnoresInvertColors
                accessible={false}
                resizeMode="contain"
                style={styles.thumb}
              />
            ) : (
              <View style={[styles.thumb, styles.thumbEmpty]} />
            )}
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>{item.shortName}</Text>
              <Text style={styles.rowMeta}>{item.name}</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

export function ProductDetails({ product, onBack }: { product: SiteProduct; onBack: () => void }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.details}>
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.back}>
        <Text style={styles.backText}>All products</Text>
      </Pressable>
      <Text style={styles.draft}>{draftNotice}</Text>
      {product.images.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.gallery}
          accessibilityLabel={`${product.images.length} photos of ${product.shortName}`}
        >
          {product.images.map((image) => (
            <View key={image.src} style={styles.galleryCard}>
              <Image
                source={{ uri: image.src }}
                accessibilityLabel={image.alt || product.shortName}
                resizeMode="contain"
                style={styles.galleryImage}
              />
            </View>
          ))}
        </ScrollView>
      ) : null}
      <Text accessibilityRole="header" style={styles.productName}>
        {product.name}
      </Text>

      {product.sizes.length > 0 ? (
        <View style={styles.card}>
          <View style={styles.tableRow}>
            {product.sizesColumns.map((column) => (
              <Text key={column} style={[styles.cell, styles.cellHead]}>
                {column}
              </Text>
            ))}
          </View>
          {product.sizes.map((row, index) => (
            <View key={index} style={styles.tableRow}>
              {row.map((cell, cellIndex) => (
                <Text key={cellIndex} selectable style={styles.cell}>
                  {cell}
                </Text>
              ))}
            </View>
          ))}
        </View>
      ) : null}

      {product.description.map((paragraph, index) => (
        <Text key={index} style={styles.body}>
          {paragraph}
        </Text>
      ))}

      <Bullets title="Key Benefits" items={product.keyBenefits} />
      <Bullets title="Indications" intro={product.indicationsIntro} items={product.indications} />
      {product.otherSections.map((section, index) => (
        <Bullets
          key={index}
          title={section.heading}
          intro={(section.paragraphs ?? []).join('\n\n')}
          items={section.items ?? []}
        />
      ))}

      {product.downloads.length > 0 ? (
        <View style={styles.block}>
          <Text style={styles.blockTitle}>Files on the site</Text>
          {product.downloads.map((download) => (
            <Text key={download.url} style={styles.body}>
              {download.label.replace(/^Download\s+/i, '')}
            </Text>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
}

function Bullets({ title, intro, items }: { title: string; intro?: string; items: string[] }) {
  if (!intro && items.length === 0) return null;
  return (
    <View style={styles.block}>
      <Text style={styles.blockTitle}>{title}</Text>
      {intro ? <Text style={styles.body}>{intro}</Text> : null}
      {items.map((item, index) => (
        <Text key={index} style={styles.bullet}>
          {'• '}
          {item}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  draft: {
    color: theme.text,
    backgroundColor: '#FFF4D6',
    fontSize: 13,
    lineHeight: 18,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  search: {
    margin: 16,
    marginBottom: 8,
    paddingHorizontal: 16,
    minHeight: 48,
    borderRadius: 24,
    backgroundColor: theme.field,
    color: theme.text,
    fontSize: 16,
  },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 16,
    marginBottom: 8,
    minHeight: 44,
    paddingRight: 12,
    overflow: 'hidden',
  },
  sectionMark: { width: 6, alignSelf: 'stretch', marginRight: 10 },
  sectionTitle: { flex: 1, color: theme.text, fontSize: 16, fontWeight: '600' },
  sectionCount: { color: theme.text, fontSize: 14 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 10,
    marginBottom: 8,
    minHeight: 72,
  },
  rowText: { flex: 1, marginLeft: 12 },
  thumb: { width: 56, height: 56, borderRadius: 8, backgroundColor: theme.surface },
  thumbEmpty: { backgroundColor: theme.field },
  gallery: { paddingHorizontal: 16, paddingTop: 8, gap: 12 },
  // One large rounded corner, as on the site's hero images.
  galleryCard: {
    width: 260,
    height: 260,
    backgroundColor: theme.surface,
    borderRadius: 12,
    borderBottomRightRadius: 48,
    borderWidth: 1,
    borderColor: theme.border,
    overflow: 'hidden',
  },
  galleryImage: { width: '100%', height: '100%' },
  rowTitle: { color: theme.text, fontSize: 16, fontWeight: '600' },
  rowMeta: { color: theme.muted, fontSize: 14, marginTop: 2 },
  empty: { color: theme.muted, fontSize: 15, padding: 16 },
  details: { paddingBottom: 32 },
  back: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 16 },
  backText: { color: theme.primary, fontSize: 16, fontWeight: '500' },
  productName: { color: theme.text, fontSize: 22, fontWeight: '600', padding: 16, paddingBottom: 8 },
  card: {
    backgroundColor: theme.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.border,
    marginHorizontal: 16,
    marginBottom: 12,
    paddingVertical: 4,
  },
  tableRow: { flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 8 },
  cell: { flex: 1, color: theme.text, fontSize: 15 },
  cellHead: { color: theme.muted, fontSize: 13, fontWeight: '600' },
  body: { color: theme.text, fontSize: 16, lineHeight: 23, paddingHorizontal: 16, marginBottom: 8 },
  block: { marginTop: 8 },
  blockTitle: { color: theme.primary, fontSize: 17, fontWeight: '600', paddingHorizontal: 16, marginBottom: 6 },
  bullet: { color: theme.text, fontSize: 16, lineHeight: 23, paddingHorizontal: 16, marginBottom: 4 },
});
