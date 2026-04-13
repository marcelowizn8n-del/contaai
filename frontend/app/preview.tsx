import React, { useState, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Image,
  StyleSheet, SafeAreaView, Dimensions, FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useStory } from '../src/context/StoryContext';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, TOUCH_TARGET } from '../src/constants/theme';
import { Ionicons } from '@expo/vector-icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PAGE_WIDTH = SCREEN_WIDTH - 48;

interface BookPageData {
  id: string;
  title: string;
  emoji: string;
  backgroundColor: string;
  imageUrl?: string;
  text: string;
  pageLabel: string;
}

export default function PreviewScreen() {
  const router = useRouter();
  const { selectedCharacter, selectedScenery, act1Text, act2Text, act3Text, resetStory } = useStory();
  const [currentPage, setCurrentPage] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const pages: BookPageData[] = [
    {
      id: 'act1',
      title: 'O Inicio',
      emoji: selectedScenery?.emoji || '🏞️',
      backgroundColor: selectedScenery?.backgroundColor || COLORS.cardBg,
      imageUrl: selectedScenery?.imageUrl,
      text: act1Text || 'Voce nao escreveu nada aqui ainda...',
      pageLabel: 'Pagina 1 de 3',
    },
    {
      id: 'act2',
      title: 'O Meio',
      emoji: selectedCharacter?.emoji || '🧑',
      backgroundColor: selectedCharacter?.backgroundColor || COLORS.cardBg,
      text: act2Text || 'Voce nao escreveu nada aqui ainda...',
      pageLabel: 'Pagina 2 de 3',
    },
    {
      id: 'act3',
      title: 'O Fim',
      emoji: `${selectedScenery?.emoji || '🏞️'} + ${selectedCharacter?.emoji || '🧑'}`,
      backgroundColor: selectedScenery?.backgroundColor || COLORS.cardBg,
      text: act3Text || 'Voce nao escreveu nada aqui ainda...',
      pageLabel: 'Pagina 3 de 3',
    },
  ];

  const handleNewStory = () => {
    resetStory();
    router.replace('/');
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentPage(viewableItems[0].index || 0);
    }
  }).current;

  const [imgError, setImgError] = useState(false);

  const renderPage = ({ item, index }: { item: BookPageData; index: number }) => (
    <View testID={`book-page-${index}`} style={styles.pageContainer}>
      <View style={[styles.bookPage, { shadowColor: item.backgroundColor }]}>
        <View style={styles.pageHeader}>
          <Text style={styles.pageLabel}>{item.pageLabel}</Text>
          <Text style={styles.pageTitle}>{item.title}</Text>
        </View>

        {index === 0 && item.imageUrl && !imgError ? (
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.pageImage}
            resizeMode="cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <View style={[styles.pageImageFallback, { backgroundColor: item.backgroundColor }]}>
            <Text style={styles.pageEmoji}>{item.emoji}</Text>
          </View>
        )}

        <ScrollView style={styles.pageTextScroll} showsVerticalScrollIndicator={false}>
          <Text style={styles.pageText}>{item.text}</Text>
        </ScrollView>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View testID="preview-screen" style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity testID="preview-back-btn" onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color={COLORS.white} />
          </TouchableOpacity>
          <Ionicons name="book" size={22} color={COLORS.secondary} />
          <Text style={styles.headerTitle}>Sua Historia</Text>
        </View>

        <Text style={styles.swipeHint}>Deslize para ler toda a historia</Text>

        <FlatList
          ref={flatListRef}
          testID="book-page-list"
          data={pages}
          renderItem={renderPage}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          snapToInterval={PAGE_WIDTH + 16}
          decelerationRate="fast"
          contentContainerStyle={styles.flatListContent}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        />

        <View testID="page-dots" style={styles.dotsContainer}>
          {pages.map((_, i) => (
            <View
              key={i}
              testID={`page-dot-${i}`}
              style={[
                styles.dot,
                i === currentPage ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>

        <View style={styles.bottomActions}>
          <TouchableOpacity
            testID="new-story-btn"
            onPress={handleNewStory}
            activeOpacity={0.8}
            style={styles.newStoryButton}
          >
            <Ionicons name="refresh" size={22} color={COLORS.white} />
            <Text style={styles.newStoryText}>Nova Historia</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.primary },
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: SPACING.lg,
    gap: 10,
  },
  backBtn: { padding: 4 },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.white,
    flex: 1,
  },
  swipeHint: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: 'center',
    paddingTop: SPACING.md,
    paddingBottom: 4,
  },
  flatListContent: {
    paddingHorizontal: 24,
  },
  pageContainer: {
    width: PAGE_WIDTH,
    marginRight: 16,
    paddingVertical: SPACING.sm,
  },
  bookPage: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 24,
    overflow: 'hidden',
    elevation: 8,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
  pageHeader: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 10,
  },
  pageLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  pageTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
    color: COLORS.primary,
    marginTop: 2,
  },
  pageImage: {
    width: '100%',
    height: 180,
  },
  pageImageFallback: {
    width: '100%',
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageEmoji: {
    fontSize: 56,
  },
  pageTextScroll: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  pageText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '500',
    color: COLORS.textMain,
    lineHeight: 30,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    gap: 8,
  },
  dot: {
    height: 10,
    borderRadius: 5,
  },
  dotActive: {
    width: 28,
    backgroundColor: COLORS.primary,
  },
  dotInactive: {
    width: 10,
    backgroundColor: COLORS.cardBg,
  },
  bottomActions: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
    gap: 12,
  },
  newStoryButton: {
    backgroundColor: COLORS.support,
    height: TOUCH_TARGET.button,
    borderRadius: BORDER_RADIUS.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    elevation: 4,
    shadowColor: COLORS.support,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  newStoryText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
});
