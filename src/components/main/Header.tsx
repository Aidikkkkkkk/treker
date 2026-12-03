import { View, Text, StyleSheet } from "react-native";
import { router } from "expo-router";
import MainPageButton from "./MainPageButton";

export default function Header() {
   return (
      <View style={styles.container}>
         <Text style={styles.title}>Моё приложение</Text>

         <MainPageButton title="Подробнее" icon="information-outline" onPress={() => router.push("./About")} />
      </View>
   );
}

const styles = StyleSheet.create({
   container: {
      width: "100%",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
   },
   title: {
      fontSize: 20,
      fontWeight: "bold",
   },
});
