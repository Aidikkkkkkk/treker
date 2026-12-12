import { useLocalSearchParams } from "expo-router";
import ShedulePage from "@/components/schedule/ShedulePage";

export default function SheduleScreen() {
   const { nameExercise } = useLocalSearchParams<{ nameExercise: string }>();
   return <ShedulePage nameExercise={nameExercise ?? ""} />;
}
