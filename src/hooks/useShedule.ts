import { useEffect, useState } from "react";
import { useTreker } from "@/context/TrekerContext";
import { GlobalError } from "@/components/global/GlobalError";
import { ServiceError } from "@/service/errorHandler";
import { IExerciseWeightResult } from "@/types";

export function useShedule(nameExercise: string) {
   const treker = useTreker();
   const [weights, setWeights] = useState<IExerciseWeightResult[]>([]);
   const [loading, setLoading] = useState(true);

   useEffect(() => {
      if (!treker) return;
      if (!nameExercise) {
         setWeights([]);
         setLoading(false);
         return;
      }

      let active = true;
      setLoading(true);

      treker
         .getExerciseWeights(nameExercise)
         .then((result) => {
            if (active) setWeights(Array.isArray(result) ? result : []);
         })
         .catch((error) => {
            if (!active) return;
            setWeights([]);
            if (error instanceof ServiceError) {
               GlobalError.show({ message: error.message, error: error.error });
            } else {
               GlobalError.show({
                  message: "Не удалось загрузить график",
                  error: "Произошла непредвиденная ошибка",
               });
            }
         })
         .finally(() => {
            if (active) setLoading(false);
         });

      return () => {
         active = false;
      };
   }, [treker, nameExercise]);

   return { weights, loading };
}
