import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useGlobalSearchParams } from 'expo-router';
import { getMeditationById } from '../../src/data/meditations';
import { addCompletedSession, isFavorite, toggleFavorite } from '../../src/storage';
import { useTheme } from '../../src/ThemeContext';
import { EmptyState, IconButton, PrimaryButton, ScreenHeader } from '../../src/components/ui';
import { FONT, SIZES } from '../../src/theme';

const tabs = ['About', 'Instructions'];

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// Detail screen: shows information about one meditation, its About and
// Instructions tabs, a favorite button, sharing and a session timer.
export default function MeditationDetailScreen() {
  const { id } = useGlobalSearchParams();
  const meditation = getMeditationById(String(id));
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [favorite, setFavorite] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(meditation ? meditation.duration * 60 : 0);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const timer = useRef(null);

  useFocusEffect(
    useCallback(() => {
      if (meditation) isFavorite(meditation.id).then(setFavorite);
    }, [meditation]),
  );

  useEffect(() => {
    if (!running) return undefined;
    timer.current = setInterval(() => {
      setSecondsLeft((value) => {
        if (value <= 1) {
          clearInterval(timer.current);
          setRunning(false);
          setCompleted(true);
          addCompletedSession(meditation);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => clearInterval(timer.current);
  }, [running, meditation]);

  if (!meditation) {
    return (
      <View style={{ flex: 1 }}>
        <ScreenHeader title="Meditation" />
        <EmptyState icon="alert-circle-outline" title="Meditation not found" />
      </View>
    );
  }

  const handleFavorite = async () => {
    setFavorite(await toggleFavorite(meditation.id));
  };

  const onShare = async () => {
    try {
      await Share.share({
        title: meditation.title,
        message: `Try "${meditation.title}" (${meditation.duration} min) in the Mindful app. ${meditation.about}`,
      });
    } catch (error) {
      console.error('Error sharing meditation:', error.message);
    }
  };

  const finishNow = async () => {
    setRunning(false);
    setCompleted(true);
    await addCompletedSession(meditation);
  };

  const reset = () => {
    setRunning(false);
    setCompleted(false);
    setSecondsLeft(meditation.duration * 60);
  };

  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader
        title="Details"
        right={
          <IconButton
            icon={favorite ? 'heart' : 'heart-outline'}
            label={favorite ? 'Remove from favorites' : 'Add to favorites'}
            color={colors.danger}
            background={colors.dangerLight}
            onPress={handleFavorite}
          />
        }
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.hero, { backgroundColor: meditation.color }]}>
          <Ionicons name={meditation.icon} size={64} color="#FFFFFF" />
          <Text style={styles.timer}>{formatTime(secondsLeft)}</Text>
          {completed && <Text style={styles.done}>Session completed. Well done!</Text>}
        </View>

        <Text style={[styles.title, { color: colors.text }]}>{meditation.title}</Text>
        <View style={styles.infoRow}>
          {[
            ['time-outline', `${meditation.duration} min`],
            ['pricetag-outline', meditation.category],
            ['bar-chart-outline', meditation.level],
            ['star', String(meditation.rating)],
          ].map(([icon, label]) => (
            <View key={label} style={[styles.info, { backgroundColor: colors.primaryLight }]}>
              <Ionicons name={icon} size={14} color={colors.primary} />
              <Text style={[styles.infoText, { color: colors.primary }]}>{label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.buttons}>
          {completed ? (
            <PrimaryButton title="Start again" icon="refresh" onPress={reset} style={{ flex: 1 }} />
          ) : (
            <PrimaryButton
              title={running ? 'Pause' : 'Start session'}
              icon={running ? 'pause' : 'play'}
              onPress={() => setRunning(!running)}
              style={{ flex: 1 }}
            />
          )}
          <PrimaryButton title="Share" icon="share-social-outline" variant="secondary" onPress={onShare} style={styles.share} />
        </View>
        {running && (
          <TouchableOpacity onPress={finishNow}>
            <Text style={[styles.finish, { color: colors.textMuted }]}>Finish and save session</Text>
          </TouchableOpacity>
        )}

        <View style={[styles.tabs, { backgroundColor: colors.primaryLight }]}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[styles.tab, activeTab === tab && { backgroundColor: colors.card }]}
            >
              <Text style={[styles.tabText, { color: activeTab === tab ? colors.primary : colors.textMuted }]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {activeTab === 'About' ? (
          <Text style={[styles.body, { color: colors.text }]}>{meditation.about}</Text>
        ) : (
          meditation.instructions.map((step, index) => (
            <View key={step} style={styles.step}>
              <View style={[styles.stepNumber, { backgroundColor: colors.primary }]}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={[styles.body, styles.stepText, { color: colors.text }]}>{step}</Text>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: SIZES.padding, paddingBottom: 40 },
  hero: { height: 210, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  timer: { color: '#FFFFFF', fontSize: 40, fontWeight: FONT.heavy, marginTop: 10, fontVariant: ['tabular-nums'] },
  done: { color: '#FFFFFF', fontWeight: FONT.bold, marginTop: 4 },
  title: { fontSize: SIZES.xxLarge, fontWeight: FONT.heavy, marginTop: 18 },
  infoRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  info: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10 },
  infoText: { fontSize: SIZES.small, fontWeight: FONT.bold },
  buttons: { flexDirection: 'row', gap: 10, marginTop: 18 },
  share: { paddingHorizontal: 18 },
  finish: { textAlign: 'center', marginTop: 12, fontSize: SIZES.small, textDecorationLine: 'underline' },
  tabs: { flexDirection: 'row', borderRadius: 14, padding: 4, marginTop: 22, marginBottom: 16 },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 11, alignItems: 'center' },
  tabText: { fontSize: SIZES.medium, fontWeight: FONT.bold },
  body: { fontSize: SIZES.medium, lineHeight: 23 },
  step: { flexDirection: 'row', gap: 12, marginBottom: 12, alignItems: 'flex-start' },
  stepNumber: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  stepNumberText: { color: '#FFFFFF', fontWeight: FONT.heavy, fontSize: SIZES.small },
  stepText: { flex: 1 },
});
