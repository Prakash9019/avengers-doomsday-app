import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { CHARACTERS } from '../../data/doomsdayData';

export default function CharacterDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const character = CHARACTERS.find((c) => c.id === id);

  if (!character) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Character not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Back Button */}
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#F8FAFC" />
          <Text style={styles.backText}>Back to Roster</Text>
        </TouchableOpacity>

        {/* Hero Header Card */}
        <View style={[styles.headerCard, { borderColor: character.accentColor }]}>
          <View style={[styles.universeBadge, { backgroundColor: character.accentColor }]}>
            <Text style={styles.universeBadgeText}>{character.universe}</Text>
          </View>
          <Text style={styles.name}>{character.name}</Text>
          <Text style={styles.actor}>Portrayed by {character.actor}</Text>
          <Text style={styles.role}>
            {character.team} • {character.role}
          </Text>
        </View>

        {/* Bio Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>DOSSIER</Text>
          <Text style={styles.bio}>{character.bio}</Text>
        </View>

        {/* Power Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>COMBAT METRICS</Text>
          {Object.entries(character.stats).map(([statName, value]) => (
            <View key={statName} style={styles.statRow}>
              <View style={styles.statLabelRow}>
                <Text style={styles.statLabel}>{statName.toUpperCase()}</Text>
                <Text style={styles.statValue}>{value}/100</Text>
              </View>
              <View style={styles.progressBg}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${value}%`, backgroundColor: character.accentColor },
                  ]}
                />
              </View>
            </View>
          ))}
        </View>

        {/* Abilities */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>POWERS & EQUIPMENT</Text>
          <View style={styles.powersWrap}>
            {character.powers.map((power) => (
              <View key={power} style={styles.powerChip}>
                <Text style={styles.powerText}>{power}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F14' },
  scrollContent: { padding: 16, paddingBottom: 32 },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  backText: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '600',
  },
  headerCard: {
    backgroundColor: '#131A22',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1.5,
    marginBottom: 18,
  },
  universeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 10,
  },
  universeBadgeText: {
    color: '#0B0F14',
    fontSize: 11,
    fontWeight: '900',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '900',
  },
  actor: {
    color: '#CBD5E1',
    fontSize: 15,
    marginTop: 4,
  },
  role: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 6,
    fontWeight: '600',
  },
  section: {
    backgroundColor: '#131A22',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1E293B',
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 10,
  },
  bio: {
    color: '#E2E8F0',
    fontSize: 14,
    lineHeight: 22,
  },
  statRow: {
    marginBottom: 12,
  },
  statLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  statLabel: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '700',
  },
  statValue: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '700',
  },
  progressBg: {
    height: 8,
    backgroundColor: '#0B0F14',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  powersWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  powerChip: {
    backgroundColor: '#0B0F14',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#263240',
  },
  powerText: {
    color: '#F8FAFC',
    fontSize: 12,
    fontWeight: '600',
  },
  errorText: {
    color: '#EF4444',
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
  },
});