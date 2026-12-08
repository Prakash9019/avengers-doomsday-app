import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Character } from '../data/doomsdayData';

interface HeroCardProps {
  character: Character;
  onPress: () => void;
}

export default function HeroCard({ character, onPress }: HeroCardProps) {
  return (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: character.accentColor }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.leftContent}>
        <View style={[styles.avatar, { borderColor: character.accentColor }]}>
          <Text style={[styles.avatarText, { color: character.accentColor }]}>
            {character.name.charAt(0)}
          </Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.heroName}>{character.name}</Text>
          <Text style={styles.actorName}>
            {character.actor} • {character.team}
          </Text>
        </View>
      </View>

      <View style={styles.rightContent}>
        <View style={styles.badge}>
          <Text style={[styles.badgeText, { color: character.accentColor }]}>
            {character.universe}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color="#64748B" />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#131A22',
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#0B0F14',
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '800',
  },
  textContainer: {
    flex: 1,
  },
  heroName: {
    color: '#F8FAFC',
    fontSize: 17,
    fontWeight: '700',
  },
  actorName: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 3,
  },
  rightContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    backgroundColor: '#0B0F14',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#263240',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
});