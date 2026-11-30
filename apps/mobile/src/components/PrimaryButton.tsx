import { Pressable, StyleSheet, Text } from 'react-native';

import { fonts } from '@/theme/typography';
import { useColors } from '@/theme/useColors';

type Props = {
  label: string;
  onPress: () => void;
};

/** Gros bouton d'action principal (pilule corail), comme le bouton « Réserver ma place ». */
export function PrimaryButton({ label, onPress }: Props) {
  const colors = useColors();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.coralDark, shadowColor: colors.coralDark },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, { color: colors.onAccent }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 999,
    paddingVertical: 18,
    paddingHorizontal: 24,
    alignItems: 'center',
    shadowOpacity: 0.3,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  pressed: { opacity: 0.88, transform: [{ scale: 0.985 }] },
  label: { fontFamily: fonts.heading, fontSize: 19 },
});
