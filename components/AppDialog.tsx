import { ReactNode } from 'react';
import { StyleSheet, TextInput, TextInputProps, View, Modal } from 'react-native';
import { fonts, radius, space, useColors } from '../util/theme';

type AppDialogProps = {
  visible: boolean;
  onClose: () => void;
  input: TextInputProps;
  children: ReactNode;
};

// Suite dialog: one filled field, actions right-aligned.
export default function AppDialog({ visible, onClose, input, children }: AppDialogProps) {
  const c = useColors();
  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <View style={[styles.scrim, { backgroundColor: c.scrim }]}>
        <View style={[styles.dialog, { backgroundColor: c.surfaceRaised }]}>
          <TextInput {...input} style={[styles.input, { color: c.ink, backgroundColor: c.input }]}
            selectionColor={c.accent} />
          <View style={styles.actions}>{children}</View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    justifyContent: 'center',
    padding: space.xl,
  },
  dialog: {
    borderRadius: radius.xl,
    padding: space.lg,
    gap: space.lg,
  },
  input: {
    height: 48,
    borderRadius: radius.sm,
    paddingHorizontal: space.md,
    fontSize: 16,
    fontFamily: fonts.body,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: space.sm,
  },
});
