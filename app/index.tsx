import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSettingsStore } from '../src/store/useSettingsStore';
import { themes } from '../src/theme/themes';
import { useClockTime } from '../src/hooks/useClockTime';
import { AnalogClock } from '../src/components/AnalogClock';
import { DigitalClock } from '../src/components/DigitalClock';
import { ModeToggle } from '../src/components/ModeToggle';

export default function HomeScreen() {
  const theme = useSettingsStore((state) => themes[state.theme]);
  const clockMode = useSettingsStore((state) => state.clockMode);
  const time = useClockTime();

  return (
    <LinearGradient
      colors={theme.background}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ModeToggle />

        <View style={styles.clockContainer}>
          {(clockMode === 'analog' || clockMode === 'both') && (
            <View style={styles.clock}>
              <AnalogClock time={time} />
            </View>
          )}

          {(clockMode === 'digital' || clockMode === 'both') && (
            <View style={styles.clock}>
              <DigitalClock time={time} />
            </View>
          )}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingVertical: 20,
  },
  clockContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 40,
    paddingVertical: 40,
  },
  clock: {
    marginVertical: 20,
  },
});