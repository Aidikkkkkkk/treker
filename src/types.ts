export interface IWeekResult {
   id: number;
   intensity: "light" | "heavy";
   minDate: string | null;
   maxDate: string | null;
}

export interface IWorkoutResult {
   id: number;
   dateWorkout: string;
   intensity: "light" | "heavy";
}

export interface IExerciseResult {
   id: number;
   workout_id: number;
   exercise_catalog_id: number;
   nameExercise: string;
}
export interface IRepResult {
   id: number;
   exercise_id: number;
   reps: number;
   weight: number;
   time: string;
}

export interface IExerciseCatalogResult {
   id: number;
   nameExercise: string;
}

export interface IExerciseCatalogUsage {
   exercises: number;
   workouts: number;
   reps: number;
}

export interface IExerciseWeightResult {
   weight: number;
   dateWorkout: string;
   intensity: "light" | "heavy";
}

export interface IDtoWeek {
   intensity: "light" | "heavy";
}

export interface IDtoWorkout {
   dateWorkout: string;
   week_id: number;
}

export interface IDtoExercise {
   workout_id: number;
   exercise_catalog_id: number;
}

export interface IDtoRep {
   exercise_id: number;
   reps: number;
   weight: number;
   time: string;
}

export interface IDtoExerciseCatalog {
   nameExercise: string;
}

export interface IDtoWeekChange {
   id: number;
   intensity: "light" | "heavy";
}

export interface IDtoWorkoutChange {
   id: number;
   dateWorkout: string;
}

export interface IDtoExerciseChange {
   id: number;
   exercise_catalog_id: number;
}

export interface IDtoRepChange {
   id: number;
   reps: number;
   weight: number;
}

export interface IDtoExerciseCatalogChange {
   id: number;
   nameExercise: string;
}
interface BaseModalProps {
   visible: boolean;
   onClose: () => void;
}
type CreateModalProps<TCreate> = BaseModalProps & {
   mode: "create";
   onCreate: (dto: TCreate) => void;
};
type EditModalProps<TEdit> = BaseModalProps & {
   mode: "edit";
   initialData: TEdit;
   onChange: (dto: TEdit) => void;
};
export type EntityModalProps<TCreate, TEdit> = CreateModalProps<TCreate> | EditModalProps<TEdit>;

export interface BaseListProps<T extends { id: number }> {
   items: T[];
   onDelete: (id: number) => void;
   onEdit?: (item: T) => void;
}
export interface IServiceError {
   message: string;
   error: string;
}
export interface IDtoLastRepsExercise {
   intensity: "light" | "heavy";
   exerciseCatalogId: number;
   currentWorkoutId: number;
}
export type ILastRepsExerciseResult = { reps: number; weight: number };
