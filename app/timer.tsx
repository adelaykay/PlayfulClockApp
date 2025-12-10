import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSettingsStore } from '../src/store/useSettingsStore';
import { useTimerStore } from '../src/store/useTimerStore';
import { themes } from '../src/theme/themes';
import { TimerControl } from '../src/components/TimerControl';

const PRESET_DURATIONS = [
  { label: '30s', seconds: 30 },
  { label: '1m', seconds: 60 },
  { label: '5m', seconds: 300 },
  { label: '10m', seconds: 600 },
  { label: '15m', seconds: 900 },
];

export default function TimerScreen() {
  const theme = useSettingsStore((state) => themes[state.theme]);
  const setDuration = useTimerStore((state) => state.setDuration);
  const isRunning = useTimerStore((state) => state.isRunning);
  const [selectedPreset, setSelectedPreset] = useState(1);

  const handlePresetSelect = (index: number, seconds: number) => {
    if (!isRunning) {
      setSelectedPreset(index);
      setDuration(seconds);
    }
  };

  return (
    <LinearGradient
      colors={theme.background}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.content}>
        <View style={styles.presets}>
          {PRESET_DURATIONS.map((preset, index) => (
            <Pressable
              key={index}
              onPress={() => handlePresetSelect(index, preset.seconds)}
              style={[
                styles.presetChip,
                selectedPreset === index && {
                  backgroundColor: theme.accentColor,
                },
                { borderColor: theme.accentColor },
              ]}
              disabled={isRunning}
            >
              <Text
                style={[
                  styles.presetText,
                  {
                    color:
                      selectedPreset === index
                        ? '#fff'
                        : theme.textPrimary,
                  },
                ]}
              >
                {preset.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <TimerControl />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 60,
    paddingHorizontal: 20,
  },
  presets: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },
  presetChip: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  presetText: {
    fontSize: 16,
    fontWeight: '700',
  },
});