import { useState } from "react";
import { View, Text, Pressable, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { useBackup } from "@/hooks/useBackup";

export default function Picker() {
   const { handlerImport, handlerExport } = useBackup();
   const [loading, setLoading] = useState(false);

   const run = async (action: () => Promise<"done" | "cancelled" | "error">, successText: string) => {
      setLoading(true);
      try {
         const result = await action();
         if (result === "done") Alert.alert("Успешно", successText);
      } finally {
         setLoading(false);
      }
   };

   const handleImport = () => run(handlerImport, "Резервная копия успешно импортирована");
   const handleExport = () => run(handlerExport, "Резервная копия сохранена");

   return (
      <View style={styles.container}>
         <Pressable style={styles.button} onPress={handleImport} disabled={loading}>
            <Text style={styles.buttonText}>Импортировать резервную копию</Text>
         </Pressable>
         <Pressable style={styles.button} onPress={handleExport} disabled={loading}>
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
