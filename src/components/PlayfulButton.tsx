import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { useSettingsStore } from '../store/useSettingsStore';
import { themes } from '../theme/themes';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface PlayfulButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary';
}

export const PlayfulButton: React.FC<PlayfulButtonProps> = ({
  onPress,
  title,
  variant = 'primary',
}) => {
  const scale = useSharedValue(1);
  const theme = useSettingsStore((state) => themes[state.theme]);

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
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.button, animatedStyle]}
    >
      <LinearGradient
        colors={variant === 'primary' ? theme.buttonBg : theme.cardBg}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <Text
          style={[
            styles.text,
            {
              color:
                variant === 'primary' ? theme.buttonText : theme.textPrimary,
            },
          ]}
        >
          {title}
        </Text>
      </LinearGradient>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 30,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  gradient: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 18,
    fontWeight: '700',
  },
});