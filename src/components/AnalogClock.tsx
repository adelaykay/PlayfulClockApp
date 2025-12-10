import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import {
  GestureDetector,
  Gesture,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import { useSettingsStore } from '../store/useSettingsStore';
import { themes } from '../theme/themes';
import { useCrankSound } from '../hooks/useCrankSound';
import { useHaptics } from '../hooks/useHaptics';

const CLOCK_SIZE = Math.min(Dimensions.get('window').width * 0.75, 300);

interface AnalogClockProps {
  time: Date;
}

export const AnalogClock: React.FC<AnalogClockProps> = ({ time }) => {
  const theme = useSettingsStore((state) => themes[state.theme]);
  const crankEnabled = useSettingsStore((state) => state.crankEnabled);
  const { playCrankSound, stopCrankSound } = useCrankSound();
  const { lightHaptic } = useHaptics();

  // Animated values for clock hands
  const hourRotation = useSharedValue(0);
  const minuteRotation = useSharedValue(0);
  const secondRotation = useSharedValue(0);
  
  // Track if user is manually rotating
  const isManualRotation = useSharedValue(false);
  const lastResetTime = useSharedValue(Date.now());

  // Calculate rotations from time
  const hours = time.getHours() % 12;
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const targetHourRotation = (hours * 30) + (minutes * 0.5);
  const targetMinuteRotation = minutes * 6;
  const targetSecondRotation = seconds * 6;

  // Update rotations when time changes
  useEffect(() => {
    if (!isManualRotation.value) {
      hourRotation.value = withSpring(targetHourRotation, { damping: 15 });
      minuteRotation.value = withSpring(targetMinuteRotation, { damping: 15 });
      secondRotation.value = withTiming(targetSecondRotation, { duration: 200 });
    }
  }, [time]);

  // Reset to real time after inactivity
  useEffect(() => {
    const interval = setInterval(() => {
      const timeSinceReset = Date.now() - lastResetTime.value;
      if (isManualRotation.value && timeSinceReset > 3000) {
        isManualRotation.value = false;
        hourRotation.value = withSpring(targetHourRotation);
        minuteRotation.value = withSpring(targetMinuteRotation);
        secondRotation.value = withSpring(targetSecondRotation);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [time]);

  // Gesture for minute hand
  const minuteGesture = Gesture.Rotation()
    .enabled(crankEnabled)
    .onBegin(() => {
      isManualRotation.value = true;
      playCrankSound();
    })
    .onUpdate((event) => {
      const rotation = event.rotation * (180 / Math.PI);
      minuteRotation.value = (minuteRotation.value + rotation) % 360;
      
      // Trigger haptic every 30 degrees
      if (Math.abs(rotation) > 5) {
        lightHaptic();
      }
    })
    .onEnd(() => {
      stopCrankSound();
      lastResetTime.value = Date.now();
    });

  const hourStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${hourRotation.value}deg` }],
  }));

  const minuteStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${minuteRotation.value}deg` }],
  }));

  const secondStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${secondRotation.value}deg` }],
  }));

  return (
    <GestureHandlerRootView style={styles.container}>
      <View style={[styles.clockContainer, { width: CLOCK_SIZE, height: CLOCK_SIZE }]}>
        <LinearGradient
          colors={theme.clockFace}
          style={styles.clockFace}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {/* Hour markers */}
          {[...Array(12)].map((_, i) => (
            <View
              key={i}
              style={[
                styles.hourMarker,
                {
                  transform: [
                    { rotate: `${i * 30}deg` },
                    { translateY: -CLOCK_SIZE * 0.35 },
                  ],
                },
              ]}
            />
          ))}

          {/* Hour hand */}
          <Animated.View
            style={[
              styles.hand,
              styles.hourHand,
              { backgroundColor: theme.hourHand },
              hourStyle,
            ]}
          />

          {/* Minute hand - with gesture */}
          <GestureDetector gesture={minuteGesture}>
            <Animated.View
              style={[
                styles.hand,
                styles.minuteHand,
                { backgroundColor: theme.minuteHand },
                minuteStyle,
              ]}
            />
          </GestureDetector>

          {/* Second hand */}
          <Animated.View
            style={[
              styles.hand,
              styles.secondHand,
              { backgroundColor: theme.secondHand },
              secondStyle,
            ]}
          />

          {/* Center dot */}
          <View style={[styles.centerDot, { backgroundColor: theme.accentColor }]} />
        </LinearGradient>
      </View>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  clockContainer: {
    borderRadius: 1000,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  clockFace: {
    width: '100%',
    height: '100%',
    borderRadius: 1000,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hourMarker: {
    position: 'absolute',
    width: 4,
    height: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 2,
  },
  hand: {
    position: 'absolute',
    borderRadius: 10,
    transformOrigin: 'bottom center',
  },
  hourHand: {
    width: 8,
    height: CLOCK_SIZE * 0.25,
    bottom: '50%',
  },
  minuteHand: {
    width: 6,
    height: CLOCK_SIZE * 0.35,
    bottom: '50%',
  },
  secondHand: {
    width: 3,
    height: CLOCK_SIZE * 0.38,
    bottom: '50%',
  },
  centerDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    position: 'absolute',
  },
});
