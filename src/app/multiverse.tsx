import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { CHARACTERS } from '../../data/doomsdayData';
import HeroCard from '../../components/HeroCard';

const UNIVERSES = ['All', 'Earth-616', 'Earth-828', 'Earth-10005'];

export default function MultiverseScreen() {
  const [selectedUniverse, setSelectedUniverse] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const filteredCast = CHARACTERS.filter((item) => {
    const matchesUniverse =
      selectedUniverse === 'All' || item.universe === selectedUniverse;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.actor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesUniverse && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>AVENGERS: DOOMSDAY</Text>
      <Text style={styles.subHeader}>Multiverse Roster</Text>

      {/* Search Bar */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color="#64748B" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search hero, villain, or actor..."
          placeholderTextColor="#64748B"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Universe Filter Chips */}
      <View style={styles.filterRow}>
        {UNIVERSES.map((uni) => (
          <TouchableOpacity
            key={uni}
            style={[styles.chip, selectedUniverse === uni && styles.activeChip]}
            onPress={() => setSelectedUniverse(uni)}
          >
            <Text
              style={[
                styles.chipText,
                selectedUniverse === uni && styles.activeChipText,
              ]}
            >
              {uni}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Character Cards */}
      <FlatList
        data={filteredCast}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No characters match your filter.</Text>
        }
        renderItem={({ item }) => (
          <HeroCard
            character={item}
            onPress={() => router.push(`/character/${item.id}`)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F14', paddingHorizontal: 16 },
  header: {
    color: '#2ECC71',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginTop: 12,
  },
  subHeader: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#131A22',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    borderWidth: 1,
    borderColor: '#1E293B',
    marginBottom: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    color: '#F8FAFC',
    fontSize: 14,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
    flexWrap: 'wrap',
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#161E27',
    borderWidth: 1,
    borderColor: '#263240',
  },
  activeChip: {
    backgroundColor: '#1E8449',
    borderColor: '#2ECC71',
  },
  chipText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },
  activeChipText: {
    color: '#FFFFFF',
  },
  emptyText: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 40,
    fontSize: 14,
  },
});