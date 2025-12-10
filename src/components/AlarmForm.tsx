import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, Pressable } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useAlarmStore } from '../store/useAlarmStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { themes } from '../theme/themes';
import { PlayfulButton } from './PlayfulButton';
import { getDayName } from '../utils/timeHelpers';

interface AlarmFormProps {
  onClose: () => void;
  editingId?: string;
}

export const AlarmForm: React.FC<AlarmFormProps> = ({ onClose, editingId }) => {
  const theme = useSettingsStore((state) => themes[state.theme]);
  const addAlarm = useAlarmStore((state) => state.addAlarm);
  const alarms = useAlarmStore((state) => state.alarms);
  
  const editingAlarm = editingId ? alarms.find(a => a.id === editingId) : null;

  const [time, setTime] = useState(editingAlarm?.time || new Date());
  const [label, setLabel] = useState(editingAlarm?.label || '');
  const [repeatDays, setRepeatDays] = useState<number[]>(editingAlarm?.repeatDays || []);

  const toggleDay = (day: number) => {
    setRepeatDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day].sort()
    );
  };

  const handleSave = () => {
    addAlarm({
      time,
      label,
      repeatDays,
      enabled: true,
      soundKey: 'chime',
    });
    onClose();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={[styles.title, { color: theme.textPrimary }]}>
        {editingId ? 'Edit Alarm' : 'New Alarm'}
      </Text>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
          Time
        </Text>
        <DateTimePicker
          value={time}
          mode="time"
          display="spinner"
          onChange={(event, date) => date && setTime(date)}
        />
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
          Label
        </Text>
        <TextInput
          value={label}
          onChangeText={setLabel}
          placeholder="Morning workout"
          placeholderTextColor={theme.textSecondary}
          style={[
            styles.input,
            {
              color: theme.textPrimary,
              borderColor: theme.accentColor,
              backgroundColor: theme.cardBg[0],
            },
          ]}
        />
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
          Repeat
        </Text>
        <View style={styles.daysContainer}>
          {[0, 1, 2, 3, 4, 5, 6].map((day) => (
            <Pressable
              key={day}
              onPress={() => toggleDay(day)}
              style={[
                styles.dayChip,
                repeatDays.includes(day) && {
                  backgroundColor: theme.accentColor,
                },
              ]}
            >
              <Text
                style={[
                  styles.dayText,
                  {
                    color: repeatDays.includes(day) ? '#fff' : theme.textSecondary,
                  },
                ]}
              >
                {getDayName(day)}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.buttons}>
        <PlayfulButton title="Cancel" onPress={onClose} variant="secondary" />
        <PlayfulButton title="Save" onPress={handleSave} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  input: {
    borderWidth: 2,
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
  },
  daysContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  dayChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  dayText: {
    fontSize: 14,
    fontWeight: '600',
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
});