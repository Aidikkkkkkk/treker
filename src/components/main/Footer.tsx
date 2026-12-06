import { View, StyleSheet } from "react-native";
import { router } from "expo-router";
import MainPageButton from "./MainPageButton";

export default function Footer() {
   return (
      <View style={styles.container}>
         <MainPageButton title="Темы" icon="palette-outline" onPress={() => router.push("./Theme")} />
         <MainPageButton title="Данные" icon="database-sync-outline" onPress={() => router.push("./Backup")} />
      </View>
   );
}

const styles = StyleSheet.create({
   container: {
      width: "100%",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: 16,
      paddingTop: 12,
      paddingBottom: 8,
   },
});
