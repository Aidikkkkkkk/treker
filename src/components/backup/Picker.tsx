import { useState } from "react";
import { View, Text, Pressable, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { useBackup } from "@/hooks/useBackup";
import { reloadAsync } from "expo-updates";

export default function Picker() {
   const { handlerImport, handlerExport } = useBackup();
   const [loading, setLoading] = useState(false);

   const handleImport = async () => {
      setLoading(true);
      try {
         const result = await handlerImport();
         if (result === "done")
            Alert.alert(
               "Требуется перезапуск",
               "Резервная копия успешно импортирована. Для отображения новых данных, пожалуйста, перезагрузите приложение",
               [
                  {
                     text: "Перезапустить",
                     onPress: async () => {
                        try {
                           await reloadAsync();
                        } catch (e) {
                           console.error("Ошибка при перезапуске:", e);
                        }
                     },
                  },
               ],
               { cancelable: false },
            );
      } finally {
         setLoading(false);
      }
   };
   const handleExport = () => Alert.alert("Резервная копия сохранена");

   return (
      <View style={styles.container}>
         <Pressable style={styles.button} onPress={handleImport} disabled={loading}>
            <Text style={styles.buttonText}>Импортировать резервную копию</Text>
         </Pressable>
         <Pressable style={styles.button} onPress={handlerExport} disabled={loading}>
            <Text style={styles.buttonText}>Экспортировать резервную копию</Text>
         </Pressable>
         {loading && <ActivityIndicator size="small" />}
      </View>
   );
}

const styles = StyleSheet.create({
   container: {
      gap: 12,
      padding: 16,
   },
   button: {
      backgroundColor: "#2563EB",
      padding: 14,
      borderRadius: 8,
      alignItems: "center",
   },
   buttonText: {
      color: "#FFFFFF",
      fontSize: 15,
      fontWeight: "600",
   },
});
