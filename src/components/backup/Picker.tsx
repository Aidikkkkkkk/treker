import { useState } from "react";
import { View, Text, TextInput, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useBackup } from "@/hooks/useBackup";
import { reloadAsync } from "expo-updates";
import { useStyles } from "@/context/ThemeContext";
import CustomButtonIcon from "../global/CustomButtonIcon";
import CustomBackButton from "../global/CustomBackButton";

export default function Picker() {
   const { handlerImport, handlerExport } = useBackup();
   const [loading, setLoading] = useState(false);
   const { COLORS } = useStyles();
   const [fileName, setFileName] = useState<string>("");

   const handleImport = async () => {
      if (loading) return;
      setLoading(true);
      try {
         const result = await handlerImport();
         if (result === "done") {
            Alert.alert(
               "Требуется перезапуск",
               "Резервная копия успешно импортирована. Для отображения новых данных, пожалуйста, перезагрузите приложение",
               [
                  {
                     text: "Перезапустить",
                     onPress: async () => await reloadAsync(),
                  },
               ],
               { cancelable: false },
            );
         }
      } finally {
         setLoading(false);
      }
   };
   const handleExport = async () => {
      if (loading) return;
      setLoading(true);
      try {
         await handlerExport(fileName.length > 0 ? fileName : "my_backup");
         Alert.alert("Готово", "Резервная копия сохранена");
      } finally {
         setLoading(false);
      }
   };

   return (
      <View style={[styles.container, { backgroundColor: COLORS.background }]}>
         <CustomBackButton />
         <View style={[styles.card, { backgroundColor: COLORS.surface, borderColor: COLORS.border }]}>
            <View style={[styles.iconWrapper, { backgroundColor: COLORS.accentSoft }]}>
               <MaterialCommunityIcons name="database-sync-outline" size={28} color={COLORS.accent} />
            </View>
            <Text style={[styles.title, { color: COLORS.textPrimary }]}>Резервное копирование</Text>
            <Text style={[styles.description, { color: COLORS.textSecondary }]}>
               Сохраните файл с тренировками на устройство или восстановите данные из ранее созданной копии.
            </Text>
         </View>

         <TextInput
            value={fileName}
            onChangeText={setFileName}
            placeholder="Имя файла"
            placeholderTextColor={COLORS.textSecondary}
            editable={!loading}
            style={[
               styles.input,
               {
                  color: COLORS.textPrimary,
                  backgroundColor: COLORS.surface,
                  borderColor: COLORS.border,
               },
            ]}
         />

         <View style={[styles.actions, loading && styles.actionsDisabled]}>
            <CustomButtonIcon
               title="Экспортировать резервную копию"
               icon="database-export-outline"
               onPress={handleExport}
               fullWidth
            />
            <CustomButtonIcon
               title="Импортировать резервную копию"
               icon="database-import-outline"
               onPress={handleImport}
               fullWidth
               style={{ backgroundColor: COLORS.light }}
            />
         </View>

         {loading && (
            <View style={styles.loaderContainer}>
               <ActivityIndicator size="small" color={COLORS.accent} />
               <Text style={[styles.loaderText, { color: COLORS.textSecondary }]}>Обработка данных...</Text>
            </View>
         )}
      </View>
   );
}

const styles = StyleSheet.create({
   container: {
      flex: 1,
      padding: 24,
      gap: 16,
      justifyContent: "center",
   },
   card: {
      padding: 20,
      borderRadius: 20,
      borderWidth: 1,
      alignItems: "center",
      gap: 10,
   },
   iconWrapper: {
      width: 56,
      height: 56,
      borderRadius: 16,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 4,
   },
   title: {
      fontSize: 18,
      fontWeight: "800",
   },
   description: {
      fontSize: 14,
      textAlign: "center",
      lineHeight: 20,
   },
   input: {
      height: 48,
      borderRadius: 14,
      borderWidth: 1,
      paddingHorizontal: 14,
      fontSize: 15,
   },
   actions: {
      gap: 12,
   },
   actionsDisabled: {
      opacity: 0.5,
      pointerEvents: "none",
   },
   loaderContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
   },
   loaderText: {
      fontSize: 13,
      fontWeight: "500",
   },
});
