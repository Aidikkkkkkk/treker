import { FlatList, Pressable, StyleSheet, View, ListRenderItem, Text } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useStyles } from "@/context/ThemeContext";

type ListProps<T> = {
   data: T[];
   renderItem: ListRenderItem<T>;
   keyExtractor: (item: T) => string;
   onDelete?: (item: T) => void;
   onEdit?: (item: T) => void;
   onInfo?: (item: T) => void;
   onChart?: (item: T) => void;
   onPress?: (item: T) => void;
   contentContainerStyle?: object;
};
function TrashIcon({ active }: { active: boolean }) {
   const { COLORS } = useStyles();
   const color = active ? COLORS.danger : COLORS.iconMuted;
   return (
      <View style={trash.wrap}>
         <View style={[trash.lidGroup, active && trash.lidActive]}>
            <View style={[trash.handle, { borderColor: color }]} />
            <View style={[trash.lid, { backgroundColor: color }]} />
         </View>
         <View style={[trash.body, { borderColor: color }]}>
            <View style={[trash.line, { backgroundColor: color }]} />
            <View style={[trash.line, { backgroundColor: color }]} />
         </View>
      </View>
   );
}

export default function CustomList<T>({
   data,
   renderItem,
   keyExtractor,
   onDelete,
   onEdit,
   onInfo,
   onChart,
   onPress,
   contentContainerStyle,
}: ListProps<T>) {
   const { COLORS } = useStyles();
   const buttonsCount = (onDelete ? 1 : 0) + (onEdit ? 1 : 0) + (onChart ? 1 : 0) + (onInfo ? 1 : 0);
   const chartBtnRight = 10 + (onDelete ? 36 : 0) + (onEdit ? 36 : 0);
   const infoBtnRight = chartBtnRight + (onChart ? 36 : 0);

   const styles = StyleSheet.create({
      list: { flexGrow: 1, justifyContent: "flex-start", paddingTop: 12, paddingBottom: 12 },
      card: {
         width: "100%",
         maxWidth: 560,
         alignSelf: "center",
         backgroundColor: COLORS.surface,
         borderColor: COLORS.border,
         borderWidth: 1,
         borderLeftWidth: 3,
         borderLeftColor: COLORS.accent,
         paddingHorizontal: 16,
         paddingVertical: 12,
         borderRadius: 18,
         marginBottom: 8,
      },
      cardPressed: { opacity: 0.82 },
      content: { flex: 1, minHeight: 38, paddingRight: buttonsCount * 38 },
      actionBtn: {
         position: "absolute",
         bottom: 9,
         width: 28,
         height: 28,
         borderRadius: 14,
         backgroundColor: COLORS.surfaceMuted,
         alignItems: "center",
         justifyContent: "center",
      },
      deleteBtn: { right: 10 },
      editBtn: { right: onDelete ? 46 : 10 },
      chartBtn: { right: chartBtnRight },
      infoBtn: { right: infoBtnRight },
      deleteBtnPressed: { backgroundColor: COLORS.dangerSoft },
      editBtnPressed: { backgroundColor: COLORS.border },
      chartBtnPressed: { backgroundColor: COLORS.accentSoft },
      infoBtnPressed: { backgroundColor: COLORS.accentSoft },
      editText: { color: COLORS.iconMuted, fontSize: 14 },
   });

   return (
      <FlatList<T>
         data={data}
         keyExtractor={keyExtractor}
         contentContainerStyle={[styles.list, contentContainerStyle]}
         showsVerticalScrollIndicator={false}
         renderItem={(info) => (
            <Pressable
               disabled={!onPress}
               onPress={() => onPress?.(info.item)}
               style={({ pressed }) => [styles.card, pressed && onPress && styles.cardPressed]}
            >
               <View style={styles.content}>{renderItem(info)}</View>
               {onEdit && (
                  <Pressable
                     onPress={() => onEdit(info.item)}
                     hitSlop={10}
                     style={({ pressed }) => [styles.actionBtn, styles.editBtn, pressed && styles.editBtnPressed]}
                  >
                     <Text style={styles.editText}>✎</Text>
                  </Pressable>
               )}
               {onChart && (
                  <Pressable
                     onPress={() => onChart(info.item)}
                     hitSlop={10}
                     style={({ pressed }) => [styles.actionBtn, styles.chartBtn, pressed && styles.chartBtnPressed]}
                  >
                     {({ pressed }) => (
                        <MaterialCommunityIcons
                           name="chart-line"
                           size={17}
                           color={pressed ? COLORS.accent : COLORS.iconMuted}
                        />
                     )}
                  </Pressable>
               )}
               {onInfo && (
                  <Pressable
                     onPress={() => onInfo(info.item)}
                     hitSlop={10}
                     style={({ pressed }) => [styles.actionBtn, styles.infoBtn, pressed && styles.infoBtnPressed]}
                  >
                     {({ pressed }) => (
                        <MaterialCommunityIcons
                           name="information-outline"
                           size={18}
                           color={pressed ? COLORS.accent : COLORS.iconMuted}
                        />
                     )}
                  </Pressable>
               )}
               {onDelete && (
                  <Pressable
                     onPress={() => onDelete(info.item)}
                     hitSlop={10}
                     style={({ pressed }) => [styles.actionBtn, styles.deleteBtn, pressed && styles.deleteBtnPressed]}
                  >
                     {({ pressed }) => <TrashIcon active={pressed} />}
                  </Pressable>
               )}
            </Pressable>
         )}
      />
   );
}

const trash = StyleSheet.create({
   wrap: { width: 14, height: 16, alignItems: "center" },
   lidGroup: { alignItems: "center" },
   lidActive: { transform: [{ translateX: -2 }, { translateY: -2 }, { rotate: "-16deg" }] },
   handle: {
      width: 6,
      height: 3,
      borderWidth: 1.5,
      borderBottomWidth: 0,
      borderTopLeftRadius: 2,
      borderTopRightRadius: 2,
   },
   lid: { width: 14, height: 1.5, borderRadius: 1 },
   body: {
      width: 11,
      height: 10,
      marginTop: 1.5,
      borderWidth: 1.5,
      borderTopWidth: 0,
      borderBottomLeftRadius: 3,
      borderBottomRightRadius: 3,
      flexDirection: "row",
      justifyContent: "space-evenly",
      alignItems: "center",
      paddingBottom: 1,
   },
   line: { width: 1.2, height: 5, borderRadius: 1 },
});
