import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useStory } from '../src/context/StoryContext';
import { CHARACTERS, SCENERIES } from '../src/constants/data';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, TOUCH_TARGET } from '../src/constants/theme';
import CharacterCard from '../src/components/CharacterCard';
import SceneryCard from '../src/components/SceneryCard';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const router = useRouter();
  const { selectedCharacter, selectedScenery, selectCharacter, selectScenery } = useStory();
  const canStart = selectedCharacter && selectedScenery;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <View testID="home-screen" style={styles.container}>
        <View style={styles.header}>
          <Ionicons name="book" size={28} color={COLORS.white} />
          <Text style={styles.headerTitle}>Story Builder</Text>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.welcomeTitle}>Vamos criar uma historia!</Text>
          <Text style={styles.welcomeSubtitle}>
            Escolha um personagem e um cenario para comecar
          </Text>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionEmoji}>🎭</Text>
              <Text style={styles.sectionTitle}>Personagem</Text>
            </View>
            <ScrollView
              testID="character-scroll"
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScroll}
            >
              {CHARACTERS.map((char) => (
                <CharacterCard
                  key={char.id}
                  character={char}
                  isSelected={selectedCharacter?.id === char.id}
                  onSelect={selectCharacter}
                />
              ))}
            </ScrollView>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionEmoji}>🏞️</Text>
              <Text style={styles.sectionTitle}>Cenario</Text>
            </View>
            <ScrollView
              testID="scenery-scroll"
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScroll}
            >
              {SCENERIES.map((scene) => (
                <SceneryCard
                  key={scene.id}
                  scenery={scene}
                  isSelected={selectedScenery?.id === scene.id}
                  onSelect={selectScenery}
                />
              ))}
            </ScrollView>
          </View>

          {canStart && (
            <View testID="selection-summary" style={styles.summaryCard}>
              <Text style={styles.summaryEmoji}>
                {selectedCharacter.emoji} + {selectedScenery.emoji}
              </Text>
              <Text style={styles.summaryText}>
                {selectedCharacter.name} na {selectedScenery.name}
              </Text>
            </View>
          )}

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              testID="start-story-btn"
              onPress={() => router.push('/act1')}
              disabled={!canStart}
              activeOpacity={0.8}
              style={[styles.startButton, !canStart && styles.startButtonDisabled]}
            >
              <Ionicons
                name="play"
                size={24}
                color={COLORS.white}
                style={styles.buttonIcon}
              />
              <Text style={styles.startButtonText}>
                Comecar Minha Historia!
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: SPACING.lg,
    gap: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.white,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  welcomeTitle: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '800',
    color: COLORS.textMain,
    textAlign: 'center',
    paddingTop: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  welcomeSubtitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '500',
    color: COLORS.textMuted,
    textAlign: 'center',
    paddingHorizontal: SPACING.xl,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
    gap: 8,
  },
  sectionEmoji: {
    fontSize: 24,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.primary,
  },
  horizontalScroll: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: 8,
  },
  summaryCard: {
    backgroundColor: COLORS.cardBg,
    marginHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.xl,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  summaryEmoji: {
    fontSize: 36,
    marginBottom: 8,
  },
  summaryText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textMain,
    textAlign: 'center',
  },
  buttonContainer: {
    paddingHorizontal: SPACING.lg,
  },
  startButton: {
    backgroundColor: COLORS.primary,
    height: TOUCH_TARGET.buttonLarge,
    borderRadius: BORDER_RADIUS.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: COLORS.primaryDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  startButtonDisabled: {
    backgroundColor: '#D1D5DB',
    shadowColor: '#9CA3AF',
    elevation: 0,
  },
  buttonIcon: {
    marginRight: 10,
  },
  startButtonText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '800',
    color: COLORS.white,
  },
});
