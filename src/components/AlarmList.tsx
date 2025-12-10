import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Switch,
  Pressable,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import { useAlarmStore } from '../store/useAlarmStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { themes } from '../theme/themes';
import { formatTime, getDayName } from '../utils/timeHelpers';
import { Ionicons } from '@expo/vector-icons';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const AlarmList: React.FC<{ onEditAlarm: (id: string) => void }> = ({
  onEditAlarm,
}) => {
  const alarms = useAlarmStore((state) => state.alarms);
  const theme = useSettingsStore((state) => themes[state.theme]);

  if (alarms.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="alarm-outline" size={64} color={theme.textSecondary} />
        <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
          No alarms set
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={alarms}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <AlarmCard alarm={item} onEdit={() => onEditAlarm(item.id)} />
      )}
      contentContainerStyle={styles.list}
    />
  );
};

interface AlarmCardProps {
  alarm: any;
  onEdit: () => void;
}

const AlarmCard: React.FC<AlarmCardProps> = ({ alarm, onEdit }) => {
  const theme = useSettingsStore((state) => themes[state.theme]);
  const toggleAlarm = useAlarmStore((state) => state.toggleAlarm);
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSpring(0.98);
    setTimeout(() => {
      scale.value = withSpring(1);
    }, 100);
    onEdit();
  };

  const repeatText =
    alarm.repeatDays.length === 7
      ? 'Every day'
      : alarm.repeatDays.length === 0
      ? 'Once'
      : alarm.repeatDays.map((d: number) => getDayName(d)).join(', ');

  return (
    <Animated.View
      entering={FadeIn}
      exiting={FadeOut}
      style={[styles.card, animatedStyle]}
    >
      <AnimatedPressable onPress={handlePress} style={styles.cardContent}>
        <LinearGradient
          colors={theme.cardBg}
          style={styles.cardGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.alarmInfo}>
            <Text style={[styles.time, { color: theme.textPrimary }]}>
              {formatTime(alarm.time)}
            </Text>
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              {alarm.label || 'Alarm'}
            </Text>
            <Text style={[styles.repeat, { color: theme.textSecondary }]}>
              {repeatText}
            </Text>
          </View>
          <Switch
            value={alarm.enabled}
            onValueChange={() => toggleAlarm(alarm.id)}
            trackColor={{ false: '#ccc', true: theme.accentColor }}
          />
        </LinearGradient>
      </AnimatedPressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  list: {
    padding: 20,
    gap: 12,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    marginTop: 16,
  },
  card: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  cardContent: {
    width: '100%',
  },
  cardGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },
  alarmInfo: {
    flex: 1,
  },
  time: {
    fontSize: 28,
    fontWeight: '700',
  },
  label: {
    fontSize: 16,
    marginTop: 4,
  },
  repeat: {
    fontSize: 14,
    marginTop: 2,
  },
});
