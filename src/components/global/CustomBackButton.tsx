import { useStyles } from "@/context/ThemeContext";
import { useRouter, usePathname } from "expo-router";
import { Pressable, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function CustomBackButton() {
   const router = useRouter();
   const pathname = usePathname();
   const { COLORS } = useStyles();
   if (pathname === "/") return null;
   return (
      <Pressable
         onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}
         style={({ pressed }) => [
            styles.button,
            { backgroundColor: COLORS.surface, borderColor: COLORS.border },
            pressed && styles.pressed,
         ]}
         accessibilityRole="button"
         accessibilityLabel="Назад"
      >
         <MaterialCommunityIcons name="arrow-left" size={23} color={COLORS.textPrimary} />
      </Pressable>
   );
}

const styles = StyleSheet.create({
   button: {
      width: 42,
      height: 42,
      borderRadius: 21,
      borderWidth: 1,
      alignItems: "center",
      justifyContent: "center",
   },
   pressed: {
      opacity: 0.65,
   },
});
