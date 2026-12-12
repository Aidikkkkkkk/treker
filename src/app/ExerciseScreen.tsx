import { useLocalSearchParams } from "expo-router";
import Exercise from "@/components/exercise/Exercise";

export default function ExerciseScreen() {
   const { workout_id, intensity } = useLocalSearchParams<{ workout_id: string; intensity: string }>();
   return (
      <Exercise
         workout_id={Number(workout_id)}
         intensity={intensity === "heavy" ? "heavy" : "light"}
      />
   );
}
