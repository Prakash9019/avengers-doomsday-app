import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { MOVIE_INFO } from '../../data/doomsdayData';

export default function HomeScreen() {
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date(MOVIE_INFO.releaseDate).getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const diff = Math.max(0, targetDate - now);

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Hero Banner */}
        <View style={styles.banner}>
          <Text style={styles.marvelTag}>MARVEL STUDIOS • PHASE SIX</Text>
          <Text style={styles.title}>{MOVIE_INFO.title}</Text>
          <Text style={styles.tagline}>"{MOVIE_INFO.tagline}"</Text>
          <Text style={styles.releaseLabel}>IN THEATERS DECEMBER 18, 2026</Text>
        </View>

        {/* Live Countdown */}
        <Text style={styles.sectionTitle}>DOOMSDAY COUNTDOWN</Text>
        <View style={styles.countdownRow}>
          {[
            { label: 'DAYS', value: timeLeft.days },
            { label: 'HRS', value: timeLeft.hours },
            { label: 'MIN', value: timeLeft.minutes },
            { label: 'SEC', value: timeLeft.seconds },
          ].map((item) => (
            <View key={item.label} style={styles.timeBox}>
              <Text style={styles.timeValue}>
                {String(item.value).padStart(2, '0')}
              </Text>
              <Text style={styles.timeLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        {/* Watch Trailer CTA */}
        <TouchableOpacity
          style={styles.trailerButton}
          onPress={() => Linking.openURL(MOVIE_INFO.trailerUrl)}
        >
          <Ionicons name="play-circle" size={24} color="#0B0F14" />
          <Text style={styles.trailerButtonText}>WATCH OFFICIAL TRAILER</Text>
        </TouchableOpacity>

        {/* Synopsis Card */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>THE STORY</Text>
          <Text style={styles.synopsis}>{MOVIE_INFO.synopsis}</Text>
        </View>

        {/* Colliding Realities Summary */}
        <Text style={styles.sectionTitle}>COLLIDING UNIVERSES</Text>
        <TouchableOpacity
          style={styles.universeCard}
          onPress={() => router.push('/(tabs)/multiverse')}
        >
          <View style={styles.universeRow}>
            <View style={[styles.dot, { backgroundColor: '#3B82F6' }]} />
            <Text style={styles.universeText}>Earth-616 — Avengers & New Avengers</Text>
          </View>
          <View style={styles.universeRow}>
            <View style={[styles.dot, { backgroundColor: '#2ECC71' }]} />
            <Text style={styles.universeText}>Earth-828 — Doctor Doom & Fantastic Four</Text>
          </View>
          <View style={styles.universeRow}>
            <View style={[styles.dot, { backgroundColor: '#F59E0B' }]} />
            <Text style={styles.universeText}>Earth-10005 — The X-Men</Text>
          </View>
          <Text style={styles.exploreLink}>Explore Full Roster →</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F14' },
  scrollContent: { padding: 16, paddingBottom: 30 },
  banner: {
    backgroundColor: '#111922',
    borderRadius: 16,
    padding: 22,
    borderWidth: 1,
    borderColor: '#1E8449',
    alignItems: 'center',
    marginBottom: 20,
  },
  marvelTag: {
    color: '#2ECC71',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 8,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 1,
  },
  tagline: {
    color: '#94A3B8',
    fontSize: 14,
    fontStyle: 'italic',
    marginTop: 6,
  },
  releaseLabel: {
    color: '#2ECC71',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 14,
    backgroundColor: '#0B0F14',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  sectionTitle: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  countdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 18,
  },
  timeBox: {
    flex: 1,
    backgroundColor: '#131A22',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  timeValue: {
    color: '#2ECC71',
    fontSize: 24,
    fontWeight: '900',
  },
  timeLabel: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 4,
  },
  trailerButton: {
    backgroundColor: '#2ECC71',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
    marginBottom: 20,
  },
  trailerButtonText: {
    color: '#0B0F14',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  card: {
    backgroundColor: '#131A22',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1E293B',
    marginBottom: 20,
  },
  cardHeading: {
    color: '#F8FAFC',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 8,
  },
  synopsis: {
    color: '#CBD5E1',
    fontSize: 14,
    lineHeight: 22,
  },
  universeCard: {
    backgroundColor: '#131A22',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1E293B',
    gap: 10,
  },
  universeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  universeText: {
    color: '#E2E8F0',
    fontSize: 14,
    fontWeight: '600',
  },
  exploreLink: {
    color: '#2ECC71',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 6,
  },
});