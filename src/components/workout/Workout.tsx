import { View, Text, StyleSheet } from "react-native";
import CustomCreateButton from "../global/CustomCreateButton";
import CustomBackButton from "../global/CustomBackButton";
import ListWorkouts from "./ListWorkouts";
import WorkoutModal from "./WorkoutModal";
import { useWorkouts } from "@/hooks/useWorkout";
import { useEntityModal } from "@/hooks/global/useEntityModal";
import { IDtoWorkoutChange } from "@/types";
import { useStyles } from "@/context/ThemeContext";

interface WorkoutProps {
   week_id: number;
}

export default function Workout({ week_id }: WorkoutProps) {
   const { SCREEN_STYLES, COLORS } = useStyles();
   const { workouts, createWorkout, changeWorkout, deleteWorkout } = useWorkouts(week_id);
   const modal = useEntityModal<IDtoWorkoutChange>();
   const isHeavy = workouts[0]?.intensity === "heavy";
   return (
      <View style={SCREEN_STYLES.content}>
         <View style={[SCREEN_STYLES.header, styles.header]}>
            <View style={styles.backButton}>
               <CustomBackButton />
            </View>

            <View style={styles.titleWrap}>
               <Text style={[SCREEN_STYLES.title, styles.title]}>Тренировки</Text>
               <Text style={[styles.subtitle, { color: isHeavy ? COLORS.heavy : COLORS.light }]}>
                  {isHeavy ? "тяжёлой недели" : "лёгкой недели"}
               </Text>
            </View>
         </View>
         <ListWorkouts items={workouts} onDelete={deleteWorkout} onEdit={modal.openEdit} />
         <CustomCreateButton title="+ Новая тренировка" onPress={modal.openCreate} />

         {modal.editing ? (
            <WorkoutModal
               mode="edit"
               visible={modal.visible}
               initialData={modal.editing}
               onClose={modal.close}
               onChange={changeWorkout}
            />
         ) : (
            <WorkoutModal
               mode="create"
               visible={modal.visible}
               onClose={modal.close}
               onCreate={(dto) => createWorkout({ week_id, ...dto })}
            />
         )}
      </View>
   );
}
const styles = StyleSheet.create({
   header: {
      justifyContent: "center",
   },
   backButton: {
      position: "absolute",
      left: 0,
      zIndex: 1,
   },
   titleWrap: {
      alignItems: "center",
      paddingHorizontal: 48,
      gap: 2,
   },
   title: {
      textAlign: "center",
   },
   subtitle: {
      fontSize: 16,
      fontWeight: "700",
      textAlign: "center",
   },
});
