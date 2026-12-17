import React, {useMemo, useState} from 'react';
import {
  FlatList,
  Image,
  ListRenderItem,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

type Category = 'All' | 'Layout' | 'Inputs' | 'Actions';

type Example = {
  id: string;
  name: string;
  description: string;
  category: Exclude<Category, 'All'>;
};

const categories: Category[] = ['All', 'Layout', 'Inputs', 'Actions'];

const examples: Example[] = [
  {
    id: 'view',
    name: 'View',
    description: 'A flexible container for grouping and arranging content.',
    category: 'Layout',
  },
  {
    id: 'text',
    name: 'Text',
    description: 'Displays and styles readable text in your interface.',
    category: 'Layout',
  },
  {
    id: 'image',
    name: 'Image',
    description: 'Shows a bundled image without needing a network connection.',
    category: 'Layout',
  },
  {
    id: 'text-input',
    name: 'TextInput',
    description: 'Accepts text typed by the user.',
    category: 'Inputs',
  },
  {
    id: 'pressable',
    name: 'Pressable',
    description: 'Responds to a press with a small interactive action.',
    category: 'Actions',
  },
  {
    id: 'scroll-view',
    name: 'ScrollView',
    description: 'Lets you scroll through the category filters above.',
    category: 'Layout',
  },
  {
    id: 'flat-list',
    name: 'FlatList',
    description: 'Renders this efficient, scrollable list of examples.',
    category: 'Layout',
  },
];

function ComponentsDemoScreen(): React.JSX.Element {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category>('All');
  const [isPressed, setIsPressed] = useState(false);

  const filteredExamples = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return examples.filter(example => {
      const matchesCategory =
        category === 'All' || example.category === category;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        example.name.toLowerCase().includes(normalizedQuery) ||
        example.description.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const renderExample: ListRenderItem<Example> = ({item, index}) => (
    <View style={styles.exampleCard}>
      <View style={styles.exampleNumber}>
        <Text style={styles.exampleNumberText}>
          {String(index + 1).padStart(2, '0')}
        </Text>
      </View>
      <View style={styles.exampleCopy}>
        <Text style={styles.exampleName}>{item.name}</Text>
        <Text style={styles.exampleDescription}>{item.description}</Text>
      </View>
      <Text style={styles.exampleArrow}>›</Text>
    </View>
  );

  const listHeader = (
    <View>
      <View style={styles.heading} testID="demo-view">
        <Text style={styles.eyebrow}>REACT NATIVE · BASICS</Text>
        <Text style={styles.title} testID="demo-text">
          Component{"\n"}playground
        </Text>
        <Text style={styles.subtitle}>
          A quick tour of the building blocks behind a mobile screen.
        </Text>
      </View>

      <View style={styles.imageCard}>
        <Image
          accessibilityLabel="Preview of the app's local login screen"
          resizeMode="cover"
          source={require('../../screenshots/login.png')}
          style={styles.previewImage}
          testID="demo-image"
        />
        <View style={styles.imageCopy}>
          <Text style={styles.imageEyebrow}>IMAGE COMPONENT</Text>
          <Text style={styles.imageTitle}>Bundled right in</Text>
          <Text style={styles.imageDescription}>
            This preview is loaded from a local project asset.
          </Text>
        </View>
      </View>

      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>⌕</Text>
        <TextInput
          accessibilityLabel="Search components"
          onChangeText={setQuery}
          placeholder="Search components"
          placeholderTextColor="#8B8996"
          returnKeyType="search"
          style={styles.searchInput}
          testID="demo-text-input"
          value={query}
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.categoryList}
        horizontal
        testID="demo-scroll-view"
        showsHorizontalScrollIndicator={false}>
        {categories.map(item => {
          const isSelected = category === item;
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{selected: isSelected}}
              key={item}
              onPress={() => setCategory(item)}
              testID={item === 'All' ? 'demo-pressable' : undefined}
              style={[styles.categoryChip, isSelected && styles.selectedChip]}>
              <Text
                style={[
                  styles.categoryText,
                  isSelected && styles.selectedCategoryText,
                ]}>
                {item}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>Building blocks</Text>
        <Text style={styles.resultCount}>{filteredExamples.length} items</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <FlatList
        contentContainerStyle={styles.listContent}
        data={filteredExamples}
        keyExtractor={item => item.id}
        testID="demo-flat-list"
        ListEmptyComponent={
          <Text style={styles.emptyMessage}>
            No components match that search. Try another name.
          </Text>
        }
        ListFooterComponent={
          <View style={styles.tryCard}>
            <View style={styles.tryCopy}>
              <Text style={styles.tryEyebrow}>YOUR TURN</Text>
              <Text style={styles.tryTitle}>Try a Pressable</Text>
              <Text style={styles.tryDescription}>
                Tap the button to see it respond.
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={() => setIsPressed(pressed => !pressed)}
              style={({pressed}) => [
                styles.tryButton,
                pressed && styles.tryButtonPressed,
              ]}>
              <Text style={styles.tryButtonText}>
                {isPressed ? 'Nice!' : 'Tap me'}
              </Text>
            </Pressable>
          </View>
        }
        ListHeaderComponent={listHeader}
        renderItem={renderExample}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F6F5FB',
  },
  listContent: {
    paddingHorizontal: 22,
    paddingBottom: 28,
  },
  heading: {
    paddingTop: 16,
    paddingBottom: 22,
  },
  eyebrow: {
    color: '#6551C8',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  title: {
    color: '#201D2D',
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: -1,
    lineHeight: 40,
  },
  subtitle: {
    color: '#716F7D',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
    maxWidth: 310,
  },
  imageCard: {
    alignItems: 'center',
    backgroundColor: '#E8E4FA',
    borderRadius: 20,
    flexDirection: 'row',
    marginBottom: 20,
    minHeight: 126,
    overflow: 'hidden',
    padding: 12,
  },
  previewImage: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    height: 102,
    width: 76,
  },
  imageCopy: {
    flex: 1,
    paddingHorizontal: 14,
  },
  imageEyebrow: {
    color: '#6551C8',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.1,
    marginBottom: 6,
  },
  imageTitle: {
    color: '#201D2D',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
  },
  imageDescription: {
    color: '#716F7D',
    fontSize: 12,
    lineHeight: 17,
  },
  searchBox: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E8E6EF',
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    height: 52,
    paddingHorizontal: 14,
  },
  searchIcon: {
    color: '#716F7D',
    fontSize: 25,
    marginRight: 9,
  },
  searchInput: {
    color: '#201D2D',
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
  },
  categoryList: {
    gap: 8,
    paddingVertical: 16,
  },
  categoryChip: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8E6EF',
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  selectedChip: {
    backgroundColor: '#6551C8',
    borderColor: '#6551C8',
  },
  categoryText: {
    color: '#716F7D',
    fontSize: 13,
    fontWeight: '600',
  },
  selectedCategoryText: {
    color: '#FFFFFF',
  },
  sectionHeading: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    color: '#201D2D',
    fontSize: 19,
    fontWeight: '700',
  },
  resultCount: {
    color: '#8B8996',
    fontSize: 12,
  },
  exampleCard: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#EFEDF4',
    borderRadius: 15,
    borderWidth: 1,
    flexDirection: 'row',
    marginBottom: 9,
    minHeight: 76,
    paddingHorizontal: 13,
    paddingVertical: 11,
  },
  exampleNumber: {
    alignItems: 'center',
    backgroundColor: '#F0EDFC',
    borderRadius: 11,
    height: 42,
    justifyContent: 'center',
    marginRight: 12,
    width: 42,
  },
  exampleNumberText: {
    color: '#6551C8',
    fontSize: 12,
    fontWeight: '700',
  },
  exampleCopy: {
    flex: 1,
  },
  exampleName: {
    color: '#201D2D',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 3,
  },
  exampleDescription: {
    color: '#858391',
    fontSize: 12,
    lineHeight: 17,
  },
  exampleArrow: {
    color: '#A5A2AF',
    fontSize: 24,
    marginLeft: 8,
  },
  emptyMessage: {
    color: '#716F7D',
    fontSize: 14,
    paddingVertical: 24,
    textAlign: 'center',
  },
  tryCard: {
    alignItems: 'center',
    backgroundColor: '#201D2D',
    borderRadius: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
    padding: 17,
  },
  tryCopy: {
    flex: 1,
  },
  tryEyebrow: {
    color: '#B9ADEE',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 5,
  },
  tryTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  tryDescription: {
    color: '#C4C1CD',
    fontSize: 11,
    marginTop: 3,
  },
  tryButton: {
    alignItems: 'center',
    backgroundColor: '#7E6AE0',
    borderRadius: 12,
    marginLeft: 10,
    paddingHorizontal: 15,
    paddingVertical: 11,
  },
  tryButtonPressed: {
    backgroundColor: '#5945BC',
  },
  tryButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});

export default ComponentsDemoScreen;