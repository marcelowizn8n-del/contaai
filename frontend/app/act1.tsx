import React, { useState, useRef } from 'react';
import {
  View, Text, TextInput, ScrollView, TouchableOpacity, Image,
  StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, Keyboard,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useStory } from '../src/context/StoryContext';
import { TRANSITION_WORDS } from '../src/constants/data';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, TOUCH_TARGET } from '../src/constants/theme';
import TransitionButton from '../src/components/TransitionButton';
import ProgressDots from '../src/components/ProgressDots';
import { Ionicons } from '@expo/vector-icons';

export default function Act1Screen() {
  const router = useRouter();
  const { selectedScenery, act1Text, setAct1Text } = useStory();
  const [localText, setLocalText] = useState(act1Text);
  const inputRef = useRef<TextInput>(null);
  const [imageError, setImageError] = useState(false);

  const handleTransitionWord = (word: string) => {
    const newText = localText ? localText + ' ' + word + ' ' : word + ' ';
    setLocalText(newText);
    setAct1Text(newText);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleNext = () => {
    setAct1Text(localText);
    Keyboard.dismiss();
    router.push('/act2');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View testID="builder-act1-screen" style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity testID="act1-back-btn" onPress={() => router.back()} style={styles.backBtn}>
              <Ionicons name="arrow-back" size={24} color={COLORS.white} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>O Inicio</Text>
            <ProgressDots currentStep={1} totalSteps={3} />
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.imageContainer}>
              {selectedScenery && !imageError ? (
                <Image
                  source={{ uri: selectedScenery.imageUrl }}
                  style={styles.sceneryImage}
                  onError={() => setImageError(true)}
                />
              ) : (
                <View style={[styles.imageFallback, { backgroundColor: selectedScenery?.backgroundColor || COLORS.cardBg }]}>
                  <Text style={styles.fallbackEmoji}>{selectedScenery?.emoji || '🏞️'}</Text>
                  <Text style={styles.fallbackText}>{selectedScenery?.name || 'Cenario'}</Text>
                </View>
              )}
            </View>

            <View style={styles.formArea}>
              <Text style={styles.promptTitle}>Onde sua historia comeca?</Text>
              <Text style={styles.promptHint}>Toque nas palavras abaixo para comecar</Text>

              <View testID="act1-transition-words" style={styles.wordsContainer}>
                {TRANSITION_WORDS.act1.map((word, i) => (
                  <TransitionButton
                    key={word}
                    text={word}
                    onPress={handleTransitionWord}
                    testID={`act1-word-${i}`}
                  />
                ))}
              </View>

              <TextInput
                ref={inputRef}
                testID="act1-text-input"
                style={styles.textInput}
                value={localText}
                onChangeText={(t) => { setLocalText(t); setAct1Text(t); }}
                placeholder="Escreva aqui o inicio da sua historia..."
                placeholderTextColor={COLORS.placeholder}
                multiline
                textAlignVertical="top"
                autoCapitalize="sentences"
              />
            </View>
          </ScrollView>

          <View style={styles.bottomBar}>
            <TouchableOpacity
              testID="act1-next-btn"
              onPress={handleNext}
              activeOpacity={0.8}
              style={styles.nextButton}
            >
              <Text style={styles.nextButtonText}>Proximo: Meio</Text>
              <Ionicons name="arrow-forward" size={22} color={COLORS.white} />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.primary },
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: SPACING.lg,
    gap: 12,
  },
  backBtn: { padding: 4 },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.white,
    flex: 1,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 20 },
  imageContainer: {
    height: 200,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  sceneryImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageFallback: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackEmoji: { fontSize: 56 },
  fallbackText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.white,
    marginTop: 8,
  },
  formArea: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
  },
  promptTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.textMain,
    marginBottom: 6,
  },
  promptHint: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    marginBottom: SPACING.lg,
  },
  wordsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: SPACING.lg,
  },
  textInput: {
    backgroundColor: COLORS.white,
    borderWidth: 3,
    borderColor: COLORS.cardBg,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    fontSize: FONT_SIZES.input,
    fontWeight: '500',
    color: COLORS.textMain,
    minHeight: 160,
    lineHeight: 32,
  },
  bottomBar: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  nextButton: {
    backgroundColor: COLORS.primary,
    height: TOUCH_TARGET.button,
    borderRadius: BORDER_RADIUS.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    elevation: 4,
    shadowColor: COLORS.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  nextButtonText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
});
