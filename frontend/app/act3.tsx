import React, { useState, useRef } from 'react';
import {
  View, Text, TextInput, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, Keyboard,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useStory } from '../src/context/StoryContext';
import { TRANSITION_WORDS } from '../src/constants/data';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, TOUCH_TARGET } from '../src/constants/theme';
import TransitionButton from '../src/components/TransitionButton';
import ProgressDots from '../src/components/ProgressDots';
import { Ionicons } from '@expo/vector-icons';

export default function Act3Screen() {
  const router = useRouter();
  const { selectedCharacter, selectedScenery, act3Text, setAct3Text } = useStory();
  const [localText, setLocalText] = useState(act3Text);
  const inputRef = useRef<TextInput>(null);

  const handleTransitionWord = (word: string) => {
    const newText = localText ? localText + ' ' + word + ' ' : word + ' ';
    setLocalText(newText);
    setAct3Text(newText);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleFinish = () => {
    setAct3Text(localText);
    Keyboard.dismiss();
    router.push('/preview');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View testID="builder-act3-screen" style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity testID="act3-back-btn" onPress={() => router.back()} style={styles.backBtn}>
              <Ionicons name="arrow-back" size={24} color={COLORS.white} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>O Fim</Text>
            <ProgressDots currentStep={3} totalSteps={3} />
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={[styles.compositeContainer, { backgroundColor: selectedScenery?.backgroundColor || COLORS.cardBg }]}>
              <Text style={styles.compositeEmoji}>
                {selectedScenery?.emoji || '🏞️'} + {selectedCharacter?.emoji || '🧑'}
              </Text>
              <Text style={styles.compositeText}>
                {selectedCharacter?.name || 'Personagem'} na {selectedScenery?.name || 'Cenario'}
              </Text>
            </View>

            <View style={styles.formArea}>
              <Text style={styles.promptTitle}>Como termina a historia?</Text>
              <Text style={styles.promptHint}>Escreva o final da aventura</Text>

              <View testID="act3-transition-words" style={styles.wordsContainer}>
                {TRANSITION_WORDS.act3.map((word, i) => (
                  <TransitionButton
                    key={word}
                    text={word}
                    onPress={handleTransitionWord}
                    testID={`act3-word-${i}`}
                  />
                ))}
              </View>

              <TextInput
                ref={inputRef}
                testID="act3-text-input"
                style={styles.textInput}
                value={localText}
                onChangeText={(t) => { setLocalText(t); setAct3Text(t); }}
                placeholder="Escreva o final da sua historia..."
                placeholderTextColor={COLORS.placeholder}
                multiline
                textAlignVertical="top"
                autoCapitalize="sentences"
              />
            </View>
          </ScrollView>

          <View style={styles.bottomBar}>
            <TouchableOpacity
              testID="act3-finish-btn"
              onPress={handleFinish}
              activeOpacity={0.8}
              style={styles.finishButton}
            >
              <Ionicons name="book" size={22} color={COLORS.white} />
              <Text style={styles.finishButtonText}>Ver Minha Historia!</Text>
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
  compositeContainer: {
    height: 200,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  compositeEmoji: { fontSize: 48 },
  compositeText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 16,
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
  finishButton: {
    backgroundColor: COLORS.success,
    height: TOUCH_TARGET.button,
    borderRadius: BORDER_RADIUS.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    elevation: 4,
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  finishButtonText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
});
