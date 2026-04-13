import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, BORDER_RADIUS } from '../constants/theme';
import { Scenery } from '../constants/data';

interface SceneryCardProps {
  scenery: Scenery;
  isSelected: boolean;
  onSelect: (scenery: Scenery) => void;
}

export default function SceneryCard({ scenery, isSelected, onSelect }: SceneryCardProps) {
  const [imageError, setImageError] = React.useState(false);

  return (
    <TouchableOpacity
      testID={`scenery-card-${scenery.id}`}
      onPress={() => onSelect(scenery)}
      activeOpacity={0.7}
      style={[
        styles.card,
        isSelected && styles.cardSelected,
      ]}
    >
      {!imageError ? (
        <Image
          source={{ uri: scenery.imageUrl }}
          style={styles.image}
          onError={() => setImageError(true)}
        />
      ) : (
        <View style={[styles.fallback, { backgroundColor: scenery.backgroundColor }]}>
          <Text style={styles.fallbackEmoji}>{scenery.emoji}</Text>
        </View>
      )}
      <View style={styles.labelContainer}>
        <Text style={styles.emoji}>{scenery.emoji}</Text>
        <Text style={styles.name} numberOfLines={1}>{scenery.name}</Text>
      </View>
      {isSelected && (
        <View testID={`scenery-selected-${scenery.id}`} style={styles.checkBadge}>
          <Text style={styles.checkText}>✓</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 140,
    height: 130,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    marginRight: 12,
    borderWidth: 4,
    borderColor: 'transparent',
    backgroundColor: COLORS.cardBg,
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
  image: {
    width: '100%',
    height: 85,
    resizeMode: 'cover',
  },
  fallback: {
    width: '100%',
    height: 85,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackEmoji: {
    fontSize: 36,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
    gap: 4,
  },
  emoji: {
    fontSize: 16,
  },
  name: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMain,
    flex: 1,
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
