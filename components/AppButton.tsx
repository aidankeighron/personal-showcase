import { Pressable, StyleSheet, Text } from 'react-native';
import { fonts, radius, space, useColors } from '../util/theme';

type AppButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'tonal' | 'text' | 'danger';
};

export default function AppButton({ title, onPress, variant = 'primary' }: AppButtonProps) {
  const c = useColors();
  const fill = { primary: c.accent, tonal: c.accentSoft, text: 'transparent', danger: c.badSoft }[variant];
  const ink = { primary: c.onAccent, tonal: c.accentText, text: c.accentText, danger: c.bad }[variant];

  return (
    <Pressable onPress={onPress} hitSlop={4}
      style={({ pressed }) => [styles.base, { backgroundColor: fill, opacity: pressed ? 0.75 : 1 }]}>
      <Text style={[styles.label, { color: ink }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 40,
    borderRadius: radius.md,
    paddingHorizontal: space.lg + space.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 14,
    fontFamily: fonts.label,
  },
});
