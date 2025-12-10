import React from 'react';
import { View, Text, StyleSheet, Switch, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSettingsStore } from '../src/store/useSettingsStore';
import { themes } from '../src/theme/themes';
import { ThemeToggle } from '../src/components/ThemeToggle';
import { ModeToggle } from '../src/components/ModeToggle';

export default function SettingsScreen() {
  const theme = useSettingsStore((state) => themes[state.theme]);
  const crankEnabled = useSettingsStore((state) => state.crankEnabled);
  const soundEnabled = useSettingsStore((state) => state.soundEnabled);
  const hapticsEnabled = useSettingsStore((state) => state.hapticsEnabled);
  const toggleCrank = useSettingsStore((state) => state.toggleCrank);
  const toggleSound = useSettingsStore((state) => state.toggleSound);
  const toggleHaptics = useSettingsStore((state) => state.toggleHaptics);

  return (
    <LinearGradient
      colors={theme.background}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <ScrollView style={styles.scrollView}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
            Clock Display
          </Text>
          <ModeToggle />
        </View>

        <View style={styles.section}>
          <ThemeToggle />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
            Features
          </Text>

          <View
            style={[
              styles.settingRow,
              { backgroundColor: 'rgba(255, 255, 255, 0.9)' },
            ]}
          >
            <View style={styles.settingInfo}>
              <Text style={[styles.settingTitle, { color: theme.textPrimary }]}>
                Crankable Hands
              </Text>
              <Text style={[styles.settingDesc, { color: theme.textSecondary }]}>
                Rotate analog clock hands manually
              </Text>
            </View>
            <Switch
              value={crankEnabled}
              onValueChange={toggleCrank}
              trackColor={{ false: '#ccc', true: theme.accentColor }}
            />
          </View>

          <View
            style={[
              styles.settingRow,
              { backgroundColor: 'rgba(255, 255, 255, 0.9)' },
            ]}
          >
            <View style={styles.settingInfo}>
              <Text style={[styles.settingTitle, { color: theme.textPrimary }]}>
                Sound Effects
              </Text>
              <Text style={[styles.settingDesc, { color: theme.textSecondary }]}>
                Play sounds for interactions
              </Text>
            </View>
            <Switch
              value={soundEnabled}
              onValueChange={toggleSound}
              trackColor={{ false: '#ccc', true: theme.accentColor }}
            />
          </View>

          <View
            style={[
              styles.settingRow,
              { backgroundColor: 'rgba(255, 255, 255, 0.9)' },
            ]}
          >
            <View style={styles.settingInfo}>
              <Text style={[styles.settingTitle, { color: theme.textPrimary }]}>
                Haptic Feedback
              </Text>
              <Text style={[styles.settingDesc, { color: theme.textSecondary }]}>
                Feel vibrations on interactions
              </Text>
            </View>
            <Switch
              value={hapticsEnabled}
              onValueChange={toggleHaptics}
              trackColor={{ false: '#ccc', true: theme.accentColor }}
            />
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginVertical: 12,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    marginHorizontal: 20,
    marginVertical: 6,
    borderRadius: 16,
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  settingDesc: {
    fontSize: 14,
    marginTop: 4,
  },
});