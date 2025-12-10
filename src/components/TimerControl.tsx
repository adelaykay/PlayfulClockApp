import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { Audio } from 'expo-av';
import { useTimerStore } from '../store/useTimerStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { themes } from '../theme/themes';
import { useHaptics } from '../hooks/useHaptics';
import { formatTimerTime } from '../utils/timeHelpers';
import { PlayfulButton } from './PlayfulButton';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export const TimerControl: React.FC = () => {
  const theme = useSettingsStore((state) => themes[state.theme]);
  const soundEnabled = useSettingsStore((state) => state.soundEnabled);
  const { mediumHaptic } = useHaptics();
  
  const duration = useTimerStore((state) => state.duration);
  const remaining = useTimerStore((state) => state.remaining);
  const isRunning = useTimerStore((state) => state.isRunning);
  const start = useTimerStore((state) => state.start);
  const pause = useTimerStore((state) => state.pause);
  const reset = useTimerStore((state) => state.reset);
  const tick = useTimerStore((state) => state.tick);

  const progress = useSharedValue(1);
  const SIZE = 280;
  const STROKE_WIDTH = 20;
  const RADIUS = (SIZE - STROKE_WIDTH) / 2;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

  useEffect(() => {
    progress.value = withTiming(remaining / duration, { duration: 1000 });
  }, [remaining, duration]);

  useEffect(() => {
    if (isRunning) {
      const interval = setInterval(() => {
        tick();
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isRunning]);

  useEffect(() => {
    if (remaining === 0 && isRunning) {
      handleTimerComplete();
    }
  }, [remaining]);

  const handleTimerComplete = async () => {
    pause();
    mediumHaptic();
    
    if (soundEnabled) {
      try {
        const { sound } = await Audio.Sound.createAsync(
          require('../../assets/sounds/timer_beep.mp3')
        );
        await sound.playAsync();
      } catch (error) {
        console.error('Error playing timer sound:', error);
      }
    }
  };

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: CIRCUMFERENCE * (1 - progress.value),
  }));

  return (
    <View style={styles.container}>
      <View style={styles.timerCircle}>
        <LinearGradient
          colors={theme.digitalBg}
          style={styles.timerGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Svg width={SIZE} height={SIZE} style={styles.svg}>
            <Circle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS}
              stroke="rgba(255, 255, 255, 0.2)"
              strokeWidth={STROKE_WIDTH}
              fill="transparent"
            />
            <AnimatedCircle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS}
              stroke="#fff"
              strokeWidth={STROKE_WIDTH}
              fill="transparent"
              strokeDasharray={CIRCUMFERENCE}
              animatedProps={animatedProps}
              strokeLinecap="round"
              rotation="-90"
              origin={`${SIZE / 2}, ${SIZE / 2}`}
            />
          </Svg>
          <View style={styles.timeContainer}>
            <Text style={styles.timeText}>{formatTimerTime(remaining)}</Text>
          </View>
        </LinearGradient>
      </View>

      <View style={styles.controls}>
        {!isRunning ? (
          <PlayfulButton title={remaining === duration ? "Start" : "Resume"} onPress={start} />
        ) : (
          <PlayfulButton title="Pause" onPress={pause} />
        )}
        <PlayfulButton title="Reset" onPress={reset} variant="secondary" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 40,
  },
  timerCircle: {
    borderRadius: 1000,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  timerGradient: {
    borderRadius: 1000,
    padding: 20,
  },
  svg: {
    position: 'absolute',
  },
  timeContainer: {
    width: 280,
    height: 280,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeText: {
    fontSize: 64,
    fontWeight: '800',
    color: '#fff',
  },
  controls: {
    flexDirection: 'row',
    gap: 16,
  },
});