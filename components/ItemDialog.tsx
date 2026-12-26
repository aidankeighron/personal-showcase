import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import AppButton from './AppButton';
import { fonts, radius, space, useColors } from '../util/theme';

type ItemDialogProps = {
  visible: boolean;
  position: string;
  onChangePosition: (value: string) => void;
  onReorder: () => void;
  onDelete: () => void;
  onClose: () => void;
};

// Shown when an item is held down. Tapping outside the card closes it.
export default function ItemDialog({ visible, position, onChangePosition, onReorder, onDelete, onClose }: ItemDialogProps) {
  const c = useColors();
  return (
    <Modal animationType="fade" transparent statusBarTranslucent navigationBarTranslucent visible={visible} onRequestClose={onClose}>
      <View style={styles.center}>
        <Pressable style={[StyleSheet.absoluteFill, { backgroundColor: c.scrim }]} onPress={onClose} />
        <View style={[styles.card, { backgroundColor: c.surfaceRaised }]}>
          <Text style={[styles.label, { color: c.inkSecondary }]}>Position</Text>
          <TextInput value={position} onChangeText={onChangePosition} keyboardType="number-pad" selectTextOnFocus
            selectionColor={c.accent} style={[styles.input, { color: c.ink, backgroundColor: c.input }]} />
          <View style={styles.row}>
            <AppButton title="Cancel" variant="tonal" onPress={onClose} style={styles.half} />
            <AppButton title="Reorder" onPress={onReorder} style={styles.half} />
          </View>
          <View style={[styles.divider, { backgroundColor: c.line }]} />
          <AppButton title="Delete" variant="danger" onPress={onDelete} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: space.xl,
  },
  card: {
    width: '100%',
    maxWidth: 320,
    borderRadius: radius.xl,
    padding: space.lg,
    gap: space.md,
  },
  label: {
    fontSize: 14,
    fontFamily: fonts.caption,
    textAlign: 'center',
  },
  input: {
    height: 56,
    borderRadius: radius.md,
    textAlign: 'center',
    fontSize: 22,
    fontFamily: fonts.title,
  },
  row: {
    flexDirection: 'row',
    gap: space.sm,
  },
  half: {
    flex: 1,
  },
  divider: {
    height: 1,
  },
});
