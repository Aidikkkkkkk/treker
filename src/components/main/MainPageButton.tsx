import { Pressable, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useStyles } from "@/context/ThemeContext";

type MainPageButtonProps = {
   title: string;
   icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
   onPress: () => void;
};

export default function MainPageButton({ title, icon, onPress }: MainPageButtonProps) {
   const { COLORS } = useStyles();
   return (
      <Pressable
         onPress={onPress}
         style={({ pressed }) => [styles.button, { backgroundColor: COLORS.accent }, pressed && styles.pressed]}
      >
         <MaterialCommunityIcons name={icon} size={20} color={COLORS.textOnAccent} />
         <Text style={[styles.text, { color: COLORS.textOnAccent }]}>{title}</Text>
      </Pressable>
   );
}

const styles = StyleSheet.create({
   button: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "flex-start",
      gap: 7,
      paddingHorizontal: 12,
      paddingVertical: 9,
      borderRadius: 12,
   },
   text: {
      fontSize: 13,
      fontWeight: "700",
   },
   pressed: {
      opacity: 0.65,
   },
});
