import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { useSettingsStore, ClockMode } from '../store/useSettingsStore';
import { themes } from '../theme/themes';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const ModeToggle: React.FC = () => {
  const currentMode = useSettingsStore((state) => state.clockMode);
  const setClockMode = useSettingsStore((state) => state.setClockMode);
  const theme = useSettingsStore((state) => themes[state.theme]);

  const modes: { value: ClockMode; label: string }[] = [
    { value: 'analog', label: 'Analog' },
    { value: 'digital', label: 'Digital' },
    { value: 'both', label: 'Both' },
  ];

  return (
    <View style={styles.container}>
      {modes.map((mode) => (
        <ModeButton
          key={mode.value}
          mode={mode.value}
          label={mode.label}
          isSelected={currentMode === mode.value}
          onSelect={() => setClockMode(mode.value)}
          theme={theme}
        />
      ))}
    </View>
  );
};

interface ModeButtonProps {
  mode: ClockMode;
  label: string;
  isSelected: boolean;
  onSelect: () => void;
  theme: any;
}

const ModeButton: React.FC<ModeButtonProps> = ({
  label,
  isSelected,
  onSelect,
  theme,
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  return (
    <AnimatedPressable
      onPress={onSelect}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.modeButton, animatedStyle]}
    >
      {isSelected ? (
        <LinearGradient
          colors={theme.buttonBg}
          style={styles.modeGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={[styles.modeText, { color: theme.buttonText }]}>
            {label}
          </Text>
        </LinearGradient>
      ) : (
        <View style={[styles.modeGradient, { backgroundColor: '#f0f0f0' }]}>
          <Text style={[styles.modeText, { color: theme.textSecondary }]}>
            {label}
          </Text>
        </View>
      )}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
    padding: 20,
    justifyContent: 'center',
  },
  modeButton: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
  },
  modeGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
