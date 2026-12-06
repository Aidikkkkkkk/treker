import { View, Text, StyleSheet } from "react-native";
import { router } from "expo-router";
import Header from "./Header";
import Footer from "./Footer";
import { useStyles } from "@/context/ThemeContext";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import CustomButtonIcon from "../global/CustomButtonIcon";

export default function Body() {
   const { COLORS } = useStyles();

   return (
      <View style={[styles.container, { backgroundColor: COLORS.background }]}>
         <Header />
         <View style={styles.content}>
            <View style={styles.welcome}>
               <View style={[styles.iconContainer, { backgroundColor: COLORS.accent + "20" }]}>
                  <MaterialCommunityIcons name="weight-lifter" size={38} color={COLORS.accent} />
               </View>
               <Text style={[styles.welcomeTitle, { color: COLORS.textPrimary }]}>Добро пожаловать!</Text>
               <Text style={[styles.subtitle, { color: COLORS.textSecondary }]}>
                  Перейди к неделям, чтобы продолжить.
               </Text>
            </View>
            <CustomButtonIcon
               title="Перейти к неделям"
               icon="calendar-week-outline"
               fullWidth
               onPress={() => router.push("./WeekScreen")}
            />
         </View>
         <Footer />
      </View>
   );
}

const styles = StyleSheet.create({
   container: {
      flex: 1,
      paddingHorizontal: 20,
      paddingTop: 12,
      paddingBottom: 12,
   },

   content: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      gap: 30,
   },

   welcome: {
      alignItems: "center",
      gap: 10,
   },

   iconContainer: {
      width: 76,
      height: 76,
      borderRadius: 24,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 5,
   },

   welcomeTitle: {
      fontSize: 23,
      fontWeight: "800",
   },

   subtitle: {
      fontSize: 14,
      opacity: 0.65,
      textAlign: "center",
   },
});
