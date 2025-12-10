import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useSettingsStore } from '../store/useSettingsStore';
import { themes } from '../theme/themes';
import { formatTime } from '../utils/timeHelpers';

interface DigitalClockProps {
  time: Date;
}

export const DigitalClock: React.FC<DigitalClockProps> = ({ time }) => {
  const theme = useSettingsStore((state) => themes[state.theme]);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  // Pulse animation every second
  useEffect(() => {
    scale.value = withSequence(
      withTiming(1.05, { duration: 100 }),
      withTiming(1, { duration: 100 })
    );
    opacity.value = withSequence(
      withTiming(0.8, { duration: 100 }),
      withTiming(1, { duration: 100 })
    );
  }, [time]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={theme.digitalBg}
        style={styles.digitalContainer}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Animated.View style={animatedStyle}>
          <Text style={[styles.time, { color: theme.digitalText }]}>
            {formatTime(time)}
          </Text>
        </Animated.View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  digitalContainer: {
    paddingHorizontal: 40,
    paddingVertical: 24,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  time: {
    fontSize: 56,
    fontWeight: '800',
    letterSpacing: 2,
  },
});
