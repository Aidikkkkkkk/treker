import { View, StyleSheet } from "react-native";
import { router } from "expo-router";
import CustomButtonIcon from "../global/CustomButtonIcon";

export default function Header() {
   return (
      <View style={styles.header}>
         <CustomButtonIcon title="О Приложении" icon="information-outline" onPress={() => router.push("./About")} />
         {/*<CustomButtonIcon title="Настройки" icon="cog-outline" onPress={() => router.push("./Settings")} />*/}
      </View>
   );
}

const styles = StyleSheet.create({
   header: {
      flexDirection: "row",
      justifyContent: "flex-end",
      alignItems: "flex-end",
      padding: 8,
      gap: 6,
   },
});
