import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { QUIZ_QUESTIONS } from '../../data/doomsdayData';

export default function QuizScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];

  const handleSelect = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    if (index === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.resultCard}>
          <Text style={styles.header}>MULTIVERSE READINESS</Text>
          <Text style={styles.scoreTitle}>
            {score} / {QUIZ_QUESTIONS.length}
          </Text>
          <Text style={styles.resultMessage}>
            {score >= 4
              ? 'Supreme Sovereign Status! You are ready for Doomsday.'
              : 'Brush up on your multiversal timelines before December 18!'}
          </Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={handleRestart}>
            <Text style={styles.primaryBtnText}>PLAY AGAIN</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>
        QUESTION {currentIndex + 1} OF {QUIZ_QUESTIONS.length}
      </Text>
      <Text style={styles.questionText}>{currentQuestion.question}</Text>

      <View style={styles.optionsContainer}>
        {currentQuestion.options.map((option, idx) => {
          const isSelected = selectedOption === idx;
          const isCorrect = idx === currentQuestion.correctIndex;
          let borderColor = '#1E293B';
          let bgColor = '#131A22';

          if (selectedOption !== null) {
            if (isCorrect) {
              borderColor = '#2ECC71';
              bgColor = '#112A1D';
            } else if (isSelected) {
              borderColor = '#EF4444';
              bgColor = '#2B1418';
            }
          }

          return (
            <TouchableOpacity
              key={idx}
              style={[styles.optionBtn, { borderColor, backgroundColor: bgColor }]}
              onPress={() => handleSelect(idx)}
            >
              <Text style={styles.optionText}>{option}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {selectedOption !== null && (
        <View style={styles.feedbackBox}>
          <Text style={styles.explanation}>{currentQuestion.explanation}</Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={handleNext}>
            <Text style={styles.primaryBtnText}>
              {currentIndex + 1 === QUIZ_QUESTIONS.length ? 'SEE RESULTS' : 'NEXT QUESTION'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F14', padding: 16 },
  header: {
    color: '#2ECC71',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginTop: 12,
    marginBottom: 8,
  },
  questionText: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '700',
    lineHeight: 28,
    marginBottom: 20,
  },
  optionsContainer: { gap: 12 },
  optionBtn: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  optionText: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '600',
  },
  feedbackBox: {
    marginTop: 20,
    backgroundColor: '#131A22',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  explanation: {
    color: '#CBD5E1',
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 14,
  },
  primaryBtn: {
    backgroundColor: '#2ECC71',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#0B0F14',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  resultCard: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  scoreTitle: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: '900',
    marginVertical: 12,
  },
  resultMessage: {
    color: '#94A3B8',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
});