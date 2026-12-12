import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useStyles } from "@/context/ThemeContext";
import { IExerciseWeightResult } from "@/types";
import { useShedule } from "@/hooks/useShedule";
import CustomBackButton from "../global/CustomBackButton";
import Graph, { GraphPoint } from "./Graph";

interface ShedulePageProps {
   nameExercise: string;
}

function toPoints(rows: IExerciseWeightResult[]): GraphPoint[] {
   return rows
      .map((row) => ({ value: row.weight, date: new Date(row.dateWorkout) }))
      .filter((point) => Number.isFinite(point.value) && !Number.isNaN(point.date.getTime()));
}

export default function ShedulePage({ nameExercise }: ShedulePageProps) {
   const { SCREEN_STYLES, COLORS, LIST_ITEM_STYLES } = useStyles();
   const { weights, loading } = useShedule(nameExercise);

   const lightPoints = toPoints(weights.filter((row) => row.intensity === "light"));
   const heavyPoints = toPoints(weights.filter((row) => row.intensity === "heavy"));

   const styles = StyleSheet.create({
      title: { flex: 1 },
      scroll: { flex: 1 },
      scrollContent: { paddingBottom: 24 },
      subtitle: { color: COLORS.textSecondary, fontSize: 14, fontWeight: "500", marginBottom: 14 },
      card: {
         backgroundColor: COLORS.surface,
         borderWidth: 1,
         borderColor: COLORS.border,
         borderRadius: 18,
         padding: 12,
         marginBottom: 16,
      },
      cardHeader: {
         flexDirection: "row",
         alignItems: "center",
         justifyContent: "space-between",
         gap: 8,
         marginBottom: 10,
      },
      meta: { color: COLORS.textSecondary, fontSize: 12, fontWeight: "600" },
      empty: { color: COLORS.textSecondary, fontSize: 14, textAlign: "center", paddingVertical: 28 },
   });

   function renderSection(title: string, isLight: boolean, points: GraphPoint[], color: string) {
      const sectionWeights = points.map((point) => point.value);
      const meta =
         points.length > 0
            ? `${points.length} трен. · ${Math.min(...sectionWeights)}–${Math.max(...sectionWeights)} кг`
            : "";

      return (
         <View style={styles.card}>
            <View style={styles.cardHeader}>
               <View
                  style={[LIST_ITEM_STYLES.badge, isLight ? LIST_ITEM_STYLES.lightBadge : LIST_ITEM_STYLES.heavyBadge]}
               >
                  <Text
                     style={[
                        LIST_ITEM_STYLES.badgeText,
                        isLight ? LIST_ITEM_STYLES.lightText : LIST_ITEM_STYLES.heavyText,
                     ]}
                  >
                     {title}
                  </Text>
               </View>
               {meta ? <Text style={styles.meta}>{meta}</Text> : null}
            </View>
            {loading ? (
               <Text style={styles.empty}>Загрузка…</Text>
            ) : points.length < 2 ? (
               <Text style={styles.empty}>
                  {points.length === 0 ? "Нет данных" : "Нужно минимум две тренировки, чтобы построить график"}
               </Text>
            ) : (
               <Graph elements={points} color={color} />
            )}
         </View>
      );
   }

   return (
      <View style={SCREEN_STYLES.content}>
         <View style={SCREEN_STYLES.header}>
            <CustomBackButton />
            <Text style={[SCREEN_STYLES.title, styles.title]} numberOfLines={1}>
               {nameExercise || "График"}
            </Text>
         </View>
         <Text style={styles.subtitle}>Максимальный вес по тренировкам</Text>
         <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
         >
            {renderSection("Лёгкая неделя", true, lightPoints, COLORS.light)}
            {renderSection("Тяжёлая неделя", false, heavyPoints, COLORS.heavy)}
         </ScrollView>
      </View>
   );
}
