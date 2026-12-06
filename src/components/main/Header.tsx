import { View, StyleSheet, Text } from "react-native";
import { router } from "expo-router";
import Svg, { Polyline } from "react-native-svg";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useStyles } from "@/context/ThemeContext";
import CustomButtonIcon from "../global/CustomButtonIcon";

export default function Header() {
   const { COLORS } = useStyles();
   return (
      <View style={styles.container}>
         <View style={styles.header}>
            <View style={styles.hudContainer}>
               <Svg style={StyleSheet.absoluteFill} viewBox="0 0 200 48" preserveAspectRatio="none">
                  <Polyline points="2,46 16,3 184,3 198,46" fill="none" stroke={COLORS.accent} strokeWidth="2.5" />
               </Svg>
               <View style={styles.hudContent}>
                  <MaterialCommunityIcons name="dumbbell" size={22} color={COLORS.accent} />
                  <View>
                     <Text style={[styles.title, { color: COLORS.textPrimary }]}>TREKER</Text>
                     <Text style={[styles.subtitle, { color: COLORS.accent }]}>MY MOBILE APP</Text>
                  </View>
               </View>
            </View>
            <View style={styles.actions}>
               <CustomButtonIcon title="Подробнее" icon="information-outline" onPress={() => router.push("./About")} />
               <CustomButtonIcon title="Настройки" icon="cog-outline" onPress={() => router.push("./Settings")} />
            </View>
         </View>
      </View>
   );
}

const styles = StyleSheet.create({
   container: {
      width: "100%",
   },
   header: {
      width: "100%",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: 8,
   },
   hudContainer: {
      position: "relative",
      paddingVertical: 8,
      paddingHorizontal: 22,
      justifyContent: "center",
      alignItems: "center",
   },
   hudContent: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
   },
   title: {
      fontSize: 18,
      fontWeight: "900",
      letterSpacing: 1.5,
      lineHeight: 20,
   },
   subtitle: {
      fontSize: 9,
      fontWeight: "700",
      letterSpacing: 1.2,
   },
   actions: {
      flexDirection: "column",
      alignItems: "flex-end",
      gap: 6,
   },
});
