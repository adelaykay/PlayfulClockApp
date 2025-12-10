import React from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { useSettingsStore } from '../store/useSettingsStore';
import { themes } from '../theme/themes';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const ThemeToggle: React.FC = () => {
  const currentTheme = useSettingsStore((state) => state.theme);
  const setTheme = useSettingsStore((state) => state.setTheme);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Theme</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.themeScroll}
      >
        {Object.keys(themes).map((themeKey) => (
          <ThemeCard
            key={themeKey}
            themeKey={themeKey}
            theme={themes[themeKey]}
            isSelected={currentTheme === themeKey}
            onSelect={() => setTheme(themeKey)}
          />
        ))}
      </ScrollView>
    </View>
  );
};

interface ThemeCardProps {
  themeKey: string;
  theme: any;
  isSelected: boolean;
  onSelect: () => void;
}

const ThemeCard: React.FC<ThemeCardProps> = ({ theme, isSelected, onSelect }) => {
  const scale = useSharedValue(isSelected ? 1.05 : 1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(isSelected ? 1.05 : 1);
  };

  return (
    <AnimatedPressable
      onPress={onSelect}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.themeCard, animatedStyle]}
    >
      <LinearGradient
        colors={theme.background}
        style={[
          styles.themeGradient,
          isSelected && styles.selectedCard,
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.themeName}>{theme.name}</Text>
      </LinearGradient>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  themeScroll: {
    paddingHorizontal: 20,
    gap: 12,
  },
  themeCard: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  themeGradient: {
    width: 140,
    height: 100,
    justifyContent: 'flex-end',
    padding: 12,
    borderRadius: 20,
  },
  selectedCard: {
    borderWidth: 3,
    borderColor: '#fff',
  },
  themeName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
});