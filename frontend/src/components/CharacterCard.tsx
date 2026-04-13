import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, BORDER_RADIUS } from '../constants/theme';
import { Character } from '../constants/data';

interface CharacterCardProps {
  character: Character;
  isSelected: boolean;
  onSelect: (character: Character) => void;
}

export default function CharacterCard({ character, isSelected, onSelect }: CharacterCardProps) {
  return (
    <TouchableOpacity
      testID={`character-card-${character.id}`}
      onPress={() => onSelect(character)}
      activeOpacity={0.7}
      style={[
        styles.card,
        { backgroundColor: character.backgroundColor },
        isSelected && styles.cardSelected,
      ]}
    >
      <Text style={styles.emoji}>{character.emoji}</Text>
      <Text style={styles.name} numberOfLines={1}>{character.name}</Text>
      {isSelected && (
        <View testID={`character-selected-${character.id}`} style={styles.checkBadge}>
          <Text style={styles.checkText}>✓</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 110,
    height: 130,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 4,
    borderColor: 'transparent',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardSelected: {
    borderColor: COLORS.secondary,
    transform: [{ scale: 1.05 }],
    shadowColor: COLORS.secondary,
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  emoji: {
    fontSize: 48,
    marginBottom: 4,
  },
  name: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.white,
    textAlign: 'center',
    paddingHorizontal: 4,
  },
  checkBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.white,
  },
});
