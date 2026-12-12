import { useCallback } from "react";
import { useTreker } from "@/context/TrekerContext";
import { useCrud } from "@/hooks/global/useCrud";
import {
   IDtoExercise,
   IDtoExerciseChange,
   IDtoLastRepsExercise,
   IExerciseResult,
   ILastRepsExerciseResult,
} from "@/types";

export function useExercise(workout_id: number) {
   const treker = useTreker();
   const {
      items: exercises,
      deleteItem: deleteExercise,
      createItem: createExercise,
      changeItem: changeExercise,
      showCreate,
      setShowCreate,
      loadItems: loadExercises,
   } = useCrud<IExerciseResult, IDtoExercise, IDtoExerciseChange>({
      getAll: (id) => treker!.getAllExercises(id!),
      create: (dto) => treker!.createExercise(dto),
      remove: (id) => treker!.deleteExercise(id),
      change: (dto) => treker!.changeExercise(dto),
      parentId: workout_id,
      entityName: "упражнения",
   });
   const getLastExerciseReps = useCallback(
      async (dto: IDtoLastRepsExercise): Promise<ILastRepsExerciseResult[]> => {
         if (!treker) return [];
         return await treker.getRepsLastExercise(dto);
      },
      [treker],
   );
   return {
      exercises,
      deleteExercise,
      createExercise,
      showCreate,
      setShowCreate,
      loadExercises,
      changeExercise,
      getLastExerciseReps,
   };
}
