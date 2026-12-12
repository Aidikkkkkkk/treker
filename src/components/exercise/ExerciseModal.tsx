import { useEffect, useState } from "react";
import { Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { EntityModalProps, IDtoExercise, IDtoExerciseChange, IExerciseCatalogResult } from "@/types";
import CustomModal from "../global/CustomModal";
import { useStyles } from "@/context/ThemeContext";

type ExerciseModalProps = EntityModalProps<Omit<IDtoExercise, "workout_id">, IDtoExerciseChange> & {
   catalog: IExerciseCatalogResult[];
};

export default function ExerciseModal(props: ExerciseModalProps) {
   const { COLORS } = useStyles();
   const initial = props.mode === "edit" ? props.initialData.exercise_catalog_id : null;
   const [selectedId, setSelectedId] = useState<number | null>(initial);

   useEffect(() => {
      if (props.visible) setSelectedId(initial);
   }, [props.visible, initial]);

   const styles = StyleSheet.create({
      chipsScroll: { maxHeight: 240, marginBottom: 14 },
      chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
      chip: {
         paddingHorizontal: 14,
         paddingVertical: 9,
         borderRadius: 14,
         backgroundColor: COLORS.surfaceMuted,
         borderWidth: 1,
         borderColor: COLORS.border,
      },
      chipSelected: { borderColor: COLORS.textPrimary },
      chipText: { fontSize: 14, color: COLORS.textSecondary },
      chipTextSelected: { color: COLORS.textPrimary },
   });
   function handleSubmit() {
      if (!selectedId) return;
      if (props.mode === "edit") {
         props.onChange({ id: props.initialData.id, exercise_catalog_id: selectedId });
      } else {
         props.onCreate({ exercise_catalog_id: selectedId });
      }
      props.onClose();
   }

   const isEditing = props.mode === "edit";
   const catalog = [...props.catalog].sort((a, b) =>
      a.nameExercise.localeCompare(b.nameExercise, "ru", { sensitivity: "base" }),
   );

   return (
      <CustomModal
         visible={props.visible}
         title={isEditing ? "Изменить упражнение" : "Выбрать упражнение"}
         onClose={props.onClose}
         submit={{ title: isEditing ? "Сохранить" : "Выбрать", onPress: handleSubmit, disabled: !selectedId }}
      >
         {props.catalog.length > 0 && (
            <ScrollView
               style={styles.chipsScroll}
               contentContainerStyle={styles.chips}
               showsVerticalScrollIndicator={false}
               keyboardShouldPersistTaps="handled"
            >
               {catalog.map((item) => {
                  const isSelected = selectedId === item.id;
                  return (
                     <Pressable
                        key={item.id}
                        style={[styles.chip, isSelected && styles.chipSelected]}
                        onPress={() => setSelectedId(isSelected ? null : item.id)}
                     >
                        <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
                           {item.nameExercise}
                        </Text>
                     </Pressable>
                  );
               })}
            </ScrollView>
         )}
      </CustomModal>
   );
}
