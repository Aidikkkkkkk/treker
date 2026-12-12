import { useState } from "react";
import { View, Text } from "react-native";
import { router } from "expo-router";
import { useExercise } from "@/hooks/useExercise";
import { useExerciseCatalog } from "@/hooks/useExerciseCatalog";
import { useEntityModal } from "@/hooks/global/useEntityModal";
import { IDtoExerciseChange, IExerciseResult } from "@/types";
import CustomBackButton from "../global/CustomBackButton";
import CustomBottomBar from "../global/CustomBottomBar";
import ListExercise from "./ListExercise";
import ExerciseModal from "./ExerciseModal";
import ExerciseHistoryModal from "./ExerciseHistoryModal";
import { useStyles } from "@/context/ThemeContext";

interface ExerciseProps {
   workout_id: number;
   intensity: "light" | "heavy";
}

export default function Exercise({ workout_id, intensity }: ExerciseProps) {
   const { SCREEN_STYLES } = useStyles();
   const { exercises, createExercise, changeExercise, deleteExercise, getLastExerciseReps } = useExercise(workout_id);
   const { exerciseCatalog, loadExerciseCatalog } = useExerciseCatalog();
   const modal = useEntityModal<IDtoExerciseChange>();
   const [infoExercise, setInfoExercise] = useState<IExerciseResult | null>(null);

   function openCreate() {
      loadExerciseCatalog();
      modal.openCreate();
   }
   function openEdit(item: IDtoExerciseChange) {
      loadExerciseCatalog();
      modal.openEdit(item);
   }

   return (
      <View style={SCREEN_STYLES.content}>
         <View style={SCREEN_STYLES.header}>
            <CustomBackButton />
            <Text style={SCREEN_STYLES.title}>Упражнения</Text>
         </View>
         <ListExercise
            items={exercises}
            onDelete={deleteExercise}
            onEdit={openEdit}
            onInfo={setInfoExercise}
         />
         <CustomBottomBar
            secondary={{ title: "Каталог", onPress: () => router.push("./CatalogScreen") }}
            primary={{ title: "Выбрать упражнение", onPress: openCreate }}
         />

         <ExerciseHistoryModal
            visible={infoExercise !== null}
            exercise={infoExercise}
            intensity={intensity}
            currentWorkoutId={workout_id}
            getLastRepsExercise={getLastExerciseReps}
            onClose={() => setInfoExercise(null)}
         />

         {modal.editing ? (
            <ExerciseModal
               mode="edit"
               visible={modal.visible}
               initialData={modal.editing}
               onClose={modal.close}
               onChange={changeExercise}
               catalog={exerciseCatalog}
            />
         ) : (
            <ExerciseModal
               mode="create"
               visible={modal.visible}
               onClose={modal.close}
               onCreate={(dto) => createExercise({ workout_id, ...dto })}
               catalog={exerciseCatalog}
            />
         )}
      </View>
   );
}
