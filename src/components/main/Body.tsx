import Footer from "./Footer";
import { View, StyleSheet } from "react-native";
import Header from "./Header";
import { router } from "expo-router";
import MainPageButton from "./MainPageButton";

export default function Body() {
   return (
      <View style={styles.container}>
         <Header />

         <View style={styles.content}>
            <MainPageButton
               title="Перейти к неделям"
               icon="calendar-week-outline"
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
      padding: 16,
      justifyContent: "space-between",
   },
   content: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
   },
});
