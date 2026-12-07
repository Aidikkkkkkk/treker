import { View, Text, Pressable, Modal, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useStyles } from "@/context/ThemeContext";
import { useKeyboardHeight } from "@/hooks/useKeyboardHeight";

interface CustomModalProps {
   visible: boolean;
   title: string;
   onClose: () => void;
   children: React.ReactNode;
   submit?: { title: string; onPress: () => void; disabled?: boolean };
}

export default function CustomModal({ visible, title, onClose, children, submit }: CustomModalProps) {
   const { COLORS, MODAL_STYLES } = useStyles();
   const keyboardHeight = useKeyboardHeight();
   const insets = useSafeAreaInsets();
   const bottomOffset = keyboardHeight > 0 ? keyboardHeight : insets.bottom;
   const styles = StyleSheet.create({
      header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
      closeButton: {
         width: 30,
         height: 30,
         borderRadius: 15,
         backgroundColor: COLORS.surfaceMuted,
         justifyContent: "center",
         alignItems: "center",
      },
      closeButtonPressed: { opacity: 0.6 },
      closeText: { color: COLORS.textSecondary, fontSize: 23, lineHeight: 26, fontWeight: "400" },
   });

   return (
      <Modal visible={visible} transparent animationType="slide" statusBarTranslucent onRequestClose={onClose}>
         <View style={[MODAL_STYLES.overlay, { paddingBottom: bottomOffset }]}>
            <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
            <View style={MODAL_STYLES.modal}>
               <View style={MODAL_STYLES.indicatorContainer}>
                  <View style={MODAL_STYLES.indicator} />
               </View>
               <View style={styles.header}>
                  <Text style={MODAL_STYLES.title}>{title}</Text>
                  <Pressable
                     onPress={onClose}
                     hitSlop={12}
                     style={({ pressed }) => [styles.closeButton, pressed && styles.closeButtonPressed]}
                  >
                     <Text style={styles.closeText}>×</Text>
                  </Pressable>
               </View>
               {children}
               {submit && (
                  <Pressable
                     style={[MODAL_STYLES.createButton, submit.disabled && MODAL_STYLES.createButtonDisabled]}
                     onPress={submit.onPress}
                     disabled={submit.disabled}
                  >
                     <Text style={MODAL_STYLES.createButtonText}>{submit.title}</Text>
                  </Pressable>
               )}
            </View>
         </View>
      </Modal>
   );
}
