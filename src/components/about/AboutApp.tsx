import { View, ScrollView, StyleSheet } from "react-native";
import { useStyles } from "@/context/ThemeContext";
import Header from "./Header";
import Body from "./Body";
import Footer from "./Footer";

export default function AboutApp() {
   const { COLORS } = useStyles();
   const themed = StyleSheet.create({
      safe: {
         backgroundColor: COLORS.background,
      },
   });
   return (
      <View style={[styles.safe, themed.safe]}>
         <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false} bounces={true}>
            <Header />
            <Body />
            <Footer />
         </ScrollView>
      </View>
   );
}

const styles = StyleSheet.create({
   safe: {
      flex: 1,
   },
   container: {
      paddingHorizontal: 22,
      paddingTop: 16,
      paddingBottom: 40,
   },
});
