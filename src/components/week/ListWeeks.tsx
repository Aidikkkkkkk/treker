import { View, Text } from "react-native";
import { router } from "expo-router";
import { BaseListProps, IWeekResult } from "@/types";
import ConfirmDelete from "../global/ConfirmDelete";
import List from "../global/CustomList";
import { useStyles } from "@/context/ThemeContext";

export default function ListWeeks({ items, onDelete, onEdit }: BaseListProps<IWeekResult>) {
   const { LIST_ITEM_STYLES } = useStyles();

   const formatDateRange = (minDate: string | null, maxDate: string | null) => {
      if (!minDate || !maxDate) return "Тренировок пока нет";
      const options: Intl.DateTimeFormatOptions = {
         day: "numeric",
         month: "short",
      };
      const start = new Date(minDate).toLocaleDateString("ru-RU", options).replace(".", "");
      const end = new Date(maxDate).toLocaleDateString("ru-RU", options).replace(".", "");
      return start === end ? start : `${start} — ${end}`;
   };

   function renderWeek({ item, index }: { item: IWeekResult; index: number }) {
      const isHeavy = item.intensity === "heavy";
      return (
         <View
            style={{
               flexDirection: "row",
               alignItems: "flex-start",
               paddingRight: 36,
               justifyContent: "space-between",
            }}
         >
            <View style={{ gap: 4 }}>
               <Text style={LIST_ITEM_STYLES.title}>Неделя {items.length - index}</Text>
               <Text style={{ fontSize: 13, color: "#6B7280" }}>{formatDateRange(item.minDate, item.maxDate)}</Text>
            </View>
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
         </View>
      );
   }
   return (
      <List<IWeekResult>
         data={items}
         keyExtractor={(item) => item.id.toString()}
         renderItem={renderWeek}
         onEdit={onEdit}
         onDelete={(item) => ConfirmDelete(item, "неделю", onDelete)}
         onPress={(item) => router.push({ pathname: "./WorkoutScreen", params: { week_id: item.id } })}
      />
   );
}
