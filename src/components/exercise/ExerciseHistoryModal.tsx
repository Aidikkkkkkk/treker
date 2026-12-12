import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { IDtoLastRepsExercise, IExerciseResult, ILastRepsExerciseResult } from "@/types";
import CustomModal from "../global/CustomModal";
import { useStyles } from "@/context/ThemeContext";

interface ExerciseHistoryModalProps {
   visible: boolean;
   exercise: IExerciseResult | null;
   intensity: "light" | "heavy";
   currentWorkoutId: number;
   getLastRepsExercise: (dto: IDtoLastRepsExercise) => Promise<ILastRepsExerciseResult[]>;
   onClose: () => void;
}

export default function ExerciseHistoryModal({
   visible,
   exercise,
   intensity,
   currentWorkoutId,
   getLastRepsExercise,
   onClose,
}: ExerciseHistoryModalProps) {
   const { COLORS, LIST_ITEM_STYLES } = useStyles();
   const [reps, setReps] = useState<ILastRepsExerciseResult[]>([]);
   const [loading, setLoading] = useState(false);

   const isHeavy = intensity === "heavy";
   const exerciseCatalogId = exercise?.exercise_catalog_id ?? null;

   useEffect(() => {
      if (!visible || exerciseCatalogId === null) return;

      let active = true;
      setLoading(true);

      getLastRepsExercise({ intensity, exerciseCatalogId, currentWorkoutId })
         .then((res) => {
            if (active) setReps(Array.isArray(res) ? res : []);
         })
         .catch((error) => {
            console.error("Не удалось получить данные последнего упражнения:", error);
            if (active) setReps([]);
         })
         .finally(() => {
            if (active) setLoading(false);
         });

      return () => {
         active = false;
      };
   }, [visible, intensity, exerciseCatalogId, currentWorkoutId, getLastRepsExercise]);

   const styles = StyleSheet.create({
      badgeRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 12 },
      hint: { color: COLORS.textSecondary, fontSize: 13, fontWeight: "500" },
      scroll: { maxHeight: 320 },
      list: { gap: 8, paddingBottom: 4 },
      row: {
         flexDirection: "row",
         alignItems: "center",
         justifyContent: "space-between",
         paddingVertical: 11,
         paddingHorizontal: 14,
         borderRadius: 14,
         backgroundColor: COLORS.surfaceMuted,
         borderWidth: 1,
         borderColor: COLORS.border,
      },
      label: { color: COLORS.textSecondary, fontSize: 14, fontWeight: "600" },
      value: { color: COLORS.textPrimary, fontSize: 16, fontWeight: "700" },
      empty: { color: COLORS.textSecondary, fontSize: 14, textAlign: "center", paddingVertical: 20 },
   });

   return (
      <CustomModal visible={visible} title={exercise?.nameExercise ?? "Прошлая тренировка"} onClose={onClose}>
         <View style={styles.badgeRow}>
            <View style={[LIST_ITEM_STYLES.badge, isHeavy ? LIST_ITEM_STYLES.heavyBadge : LIST_ITEM_STYLES.lightBadge]}>
               <Text
                  style={[
                     LIST_ITEM_STYLES.badgeText,
                     isHeavy ? LIST_ITEM_STYLES.heavyText : LIST_ITEM_STYLES.lightText,
                  ]}
               >
                  {isHeavy ? "Тяжёлая" : "Лёгкая"}
               </Text>
            </View>
            <Text style={styles.hint}>Данные с прошлой тренировки</Text>
         </View>

         {loading ? (
            <Text style={styles.empty}>Загрузка…</Text>
         ) : reps.length === 0 ? (
            <Text style={styles.empty}>Нет данных о прошлой тренировке</Text>
         ) : (
            <ScrollView style={styles.scroll} contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
               {reps.map((rep, index) => (
                  <View key={index} style={styles.row}>
                     <Text style={styles.label}>Подход {index + 1}</Text>
                     <Text style={styles.value}>
                        {rep.reps} × {rep.weight} кг
                     </Text>
                  </View>
               ))}
            </ScrollView>
         )}
      </CustomModal>
   );
}
