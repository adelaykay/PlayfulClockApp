import { useEffect, useRef } from 'react';
import { Audio } from 'expo-av';
import { useSettingsStore } from '../store/useSettingsStore';

export const useCrankSound = () => {
  const soundRef = useRef<Audio.Sound | null>(null);
  const soundEnabled = useSettingsStore((state) => state.soundEnabled);

  useEffect(() => {
    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, []);

  const playCrankSound = async () => {
    if (!soundEnabled) return;

    try {
      if (soundRef.current) {
        await soundRef.current.replayAsync();
      } else {
        const { sound } = await Audio.Sound.createAsync(
          require('../../assets/sounds/crank.wav'),
          { isLooping: true }
        );
        soundRef.current = sound;
        await sound.playAsync();
      }
    } catch (error) {
      console.error('Error playing crank sound:', error);
    }
  };

  const stopCrankSound = async () => {
    if (soundRef.current) {
      await soundRef.current.stopAsync();
    }
  };

  return { playCrankSound, stopCrankSound };
};
