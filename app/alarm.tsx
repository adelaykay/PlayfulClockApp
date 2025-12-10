import React, { useState } from 'react';
import { View, StyleSheet, Modal, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSettingsStore } from '../src/store/useSettingsStore';
import { themes } from '../src/theme/themes';
import { AlarmList } from '../src/components/AlarmList';
import { AlarmForm } from '../src/components/AlarmForm';

export default function AlarmScreen() {
  const theme = useSettingsStore((state) => themes[state.theme]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>();

  const handleEditAlarm = (id: string) => {
    setEditingId(id);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(undefined);
  };

  return (
    <LinearGradient
      colors={theme.background}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <AlarmList onEditAlarm={handleEditAlarm} />

      <Pressable
        style={[styles.fab, { backgroundColor: theme.accentColor }]}
        onPress={() => setShowForm(true)}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </Pressable>

      <Modal
        visible={showForm}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={handleCloseForm}
      >
        <LinearGradient
          colors={theme.background}
          style={styles.modalContainer}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <AlarmForm onClose={handleCloseForm} editingId={editingId} />
        </LinearGradient>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  modalContainer: {
    flex: 1,
  },
});
