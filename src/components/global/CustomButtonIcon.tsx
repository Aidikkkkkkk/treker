import { Pressable, Text, StyleSheet, ViewStyle } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useStyles } from "@/context/ThemeContext";

type CustomButtonIconProps = {
   title: string;
   icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
   onPress: () => void;
   fullWidth?: boolean;
   style?: ViewStyle;
};

export default function CustomButtonIcon({ title, icon, onPress, fullWidth = false, style }: CustomButtonIconProps) {
   const { COLORS } = useStyles();

   return (
      <Pressable
         onPress={onPress}
         accessibilityRole="button"
         style={({ pressed }) => [
            styles.button,
            { backgroundColor: COLORS.accent },
            fullWidth && styles.fullWidth,
            pressed && styles.pressed,
            style,
         ]}
      >
         <MaterialCommunityIcons name={icon} size={23} color={COLORS.textOnAccent} />

         <Text style={[styles.text, { color: COLORS.textOnAccent }]} numberOfLines={1}>
            {title}
         </Text>
      </Pressable>
   );
}

const styles = StyleSheet.create({
   button: {
      minHeight: 52,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "flex-start",
      gap: 9,
      paddingHorizontal: 17,
      paddingVertical: 12,
      borderRadius: 16,
   },

   fullWidth: {
      alignSelf: "stretch",
   },

   text: {
      fontSize: 15,
      fontWeight: "700",
   },

   pressed: {
      opacity: 0.75,
      transform: [{ scale: 0.97 }],
   },
});
