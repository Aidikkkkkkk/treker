import { TrekerRepository } from "./repository";
import {
   IDtoWorkout,
   IDtoExercise,
   IDtoWeek,
   IDtoExerciseCatalog,
   IDtoRep,
   IDtoExerciseCatalogChange,
   IDtoExerciseChange,
   IDtoRepChange,
   IDtoWeekChange,
   IDtoWorkoutChange,
   IDtoLastRepsExercise,
} from "@/types";
import { ServiceError } from "./errorHandler";

export class TrekerService {
   private trekerRepository: TrekerRepository;
   constructor(trekerRepository: TrekerRepository) {
      this.trekerRepository = trekerRepository;
   }
   private handleError(message: string, error: unknown): never {
      throw new ServiceError(message, error instanceof Error ? error.message : String(error));
   }
   private validateDate(dateString: string): string {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
         throw new ServiceError("Указана некорректная дата");
      }
      return date.toISOString();
   }
   private validateIntensity(intensity: "light" | "heavy") {
      return (intensity === "light" ? "light" : "heavy") as "light" | "heavy";
   }
   private validateNumber(value: unknown): number {
      const num = Number(value);
      if (
         value === null ||
         value === undefined ||
         (typeof value === "string" && value.trim() === "") ||
         typeof value === "boolean" ||
         !Number.isFinite(num) ||
         num <= 0
      ) {
         throw new ServiceError("Число должно быть больше 0");
      }
      return num;
   }

   async createWeek(dto: IDtoWeek) {
      const validatedIntensity = this.validateIntensity(dto.intensity);
      const validatedDto = {
         intensity: validatedIntensity,
      };
      try {
         return await this.trekerRepository.insertToWeek(validatedDto);
      } catch (error) {
         this.handleError("Не удалось создать новую неделю", error);
      }
   }
   async createWorkout(dto: IDtoWorkout) {
      const validatedDto = {
         dateWorkout: this.validateDate(dto.dateWorkout),
         week_id: this.validateNumber(dto.week_id),
      };
      try {
         return await this.trekerRepository.insertToWorkout(validatedDto);
      } catch (error) {
         this.handleError("Не удалось создать новую тренировку", error);
      }
   }
   async createExercise(dto: IDtoExercise) {
      const validatedDto = {
         workout_id: this.validateNumber(dto.workout_id),
         exercise_catalog_id: this.validateNumber(dto.exercise_catalog_id),
      };
      try {
         return await this.trekerRepository.insertToExercise(validatedDto);
      } catch (error) {
         this.handleError("Не удалось создать новое упражнение", error);
      }
   }
   async createRep(dto: IDtoRep) {
      const validatedDto = {
         exercise_id: this.validateNumber(dto.exercise_id),
         reps: this.validateNumber(dto.reps),
         weight: this.validateNumber(dto.weight),
         time: this.validateDate(dto.time),
      };
      try {
         return await this.trekerRepository.insertToRep(validatedDto);
      } catch (error) {
         this.handleError("Не удалось создать новый подход", error);
      }
   }
   async createExerciseCatalog(dto: IDtoExerciseCatalog) {
      const nameExercise = String(dto.nameExercise).trim();
      if (!nameExercise) {
         throw new ServiceError("Название упражнения не может быть пустым");
      }
      try {
         const existing = await this.trekerRepository.getRowExerciseCatalogByName(nameExercise);
         if (existing) {
            throw new ServiceError(
               "Упражнение с таким названием уже есть в каталоге",
               `«${nameExercise}» уже существует`,
            );
         }
      } catch (error) {
         if (error instanceof ServiceError) throw error;
         this.handleError("Не удалось проверить каталог упражнений", error);
      }
      try {
         return await this.trekerRepository.insertToExerciseCatalog({ nameExercise });
      } catch (error) {
         this.handleError("Не удалось добавить упражнение в каталог", error);
      }
   }
   async getAllWeeks() {
      try {
         return await this.trekerRepository.getAllRowsWeeks();
      } catch (error) {
         this.handleError("Не удалось получить список недель", error);
      }
   }
   async getAllWorkouts(week_id: number) {
      const validatedId = this.validateNumber(week_id);
      try {
         return await this.trekerRepository.getAllRowsWorkouts(validatedId);
      } catch (error) {
         this.handleError("Не удалось получить список тренировок", error);
      }
   }

   async getAllExercises(workout_id: number) {
      const validatedId = this.validateNumber(workout_id);
      try {
         return await this.trekerRepository.getAllRowsExercises(validatedId);
      } catch (error) {
         this.handleError("Не удалось получить список упражнений", error);
      }
   }
   async getAllReps(exercise_id: number) {
      const validatedId = this.validateNumber(exercise_id);
      try {
         return await this.trekerRepository.getAllRowsReps(validatedId);
      } catch (error) {
         this.handleError("Не удалось получить список подходов", error);
      }
   }
   async getRepsLastExercise(dto: IDtoLastRepsExercise) {
      const validatedDto = {
         intensity: this.validateIntensity(dto.intensity),
         exerciseCatalogId: this.validateNumber(dto.exerciseCatalogId),
         currentWorkoutId: this.validateNumber(dto.currentWorkoutId),
      };
      try {
         return await this.trekerRepository.getRepsLastExercise(validatedDto);
      } catch (error) {
         this.handleError("Не удалось получить данные последнего упражнения", error);
      }
   }
   async getAllExerciseCatalog() {
      try {
         return await this.trekerRepository.getAllRowsExerciseCatalog();
      } catch (error) {
         this.handleError("Не удалось получить каталог упражнений", error);
      }
   }
   async getExerciseWeights(nameExercise: string) {
      const validatedName = String(nameExercise ?? "").trim();
      if (!validatedName) {
         throw new ServiceError("Не указано название упражнения");
      }
      try {
         return await this.trekerRepository.getExerciseWeights(validatedName);
      } catch (error) {
         this.handleError("Не удалось получить данные для графика", error);
      }
   }
   async getExerciseCatalogUsage(id: number) {
      const validatedId = this.validateNumber(id);
      try {
         return await this.trekerRepository.getExerciseCatalogUsage(validatedId);
      } catch (error) {
         this.handleError("Не удалось получить информацию об упражнении", error);
      }
   }
   async deleteWorkout(id: number) {
      const validatedId = this.validateNumber(id);
      try {
         return await this.trekerRepository.deleteWorkout(validatedId);
      } catch (error) {
         this.handleError("Не удалось удалить тренировку", error);
      }
   }
   async deleteWeek(id: number) {
      const validatedId = this.validateNumber(id);
      try {
         return await this.trekerRepository.deleteWeek(validatedId);
      } catch (error) {
         this.handleError("Не удалось удалить неделю", error);
      }
   }
   async deleteExercise(id: number) {
      const validatedId = this.validateNumber(id);
      try {
         return await this.trekerRepository.deleteExercise(validatedId);
      } catch (error) {
         this.handleError("Не удалось удалить упражнение", error);
      }
   }
   async deleteRep(id: number) {
      const validatedId = this.validateNumber(id);
      try {
         return await this.trekerRepository.deleteRep(validatedId);
      } catch (error) {
         this.handleError("Не удалось удалить подход", error);
      }
   }
   async deleteFromExerciseCatalog(id: number) {
      const validatedId = this.validateNumber(id);
      try {
         return await this.trekerRepository.deleteFromExerciseCatalog(validatedId);
      } catch (error) {
         this.handleError("Не удалось удалить упражнение из каталога", error);
      }
   }
   async changeWeek(dto: IDtoWeekChange) {
      const validatedIntensity = (dto.intensity === "light" ? "light" : "heavy") as "light" | "heavy";
      const validatedDto: IDtoWeekChange = {
         id: this.validateNumber(dto.id),
         intensity: validatedIntensity,
      };
      try {
         return await this.trekerRepository.changeDataWeek(validatedDto);
      } catch (error) {
         this.handleError("Не удалось изменить неделю", error);
      }
   }
   async changeWorkout(dto: IDtoWorkoutChange) {
      const validatedDto: IDtoWorkoutChange = {
         id: this.validateNumber(dto.id),
         dateWorkout: this.validateDate(dto.dateWorkout),
      };
      try {
         return await this.trekerRepository.changeDataWorkout(validatedDto);
      } catch (error) {
         this.handleError("Не удалось изменить тренировку", error);
      }
   }
   async changeExercise(dto: IDtoExerciseChange) {
      const validatedDto: IDtoExerciseChange = {
         id: this.validateNumber(dto.id),
         exercise_catalog_id: this.validateNumber(dto.exercise_catalog_id),
      };
      try {
         return await this.trekerRepository.changeDataExercise(validatedDto);
      } catch (error) {
         this.handleError("Не удалось изменить упражнение", error);
      }
   }
   async changeRep(dto: IDtoRepChange) {
      const validatedDto: IDtoRepChange = {
         id: this.validateNumber(dto.id),
         reps: this.validateNumber(dto.reps),
         weight: this.validateNumber(dto.weight),
      };
      try {
         return await this.trekerRepository.changeDataRep(validatedDto);
      } catch (error) {
         this.handleError("Не удалось изменить подход", error);
      }
   }
   async changeExerciseCatalog(dto: IDtoExerciseCatalogChange) {
      const nameExercise = String(dto.nameExercise).trim();
      if (!nameExercise) {
         throw new ServiceError("Название упражнения не может быть пустым");
      }
      const id = this.validateNumber(dto.id);
      try {
         const existing = await this.trekerRepository.getRowExerciseCatalogByName(nameExercise);
         if (existing && existing.id !== id) {
            throw new ServiceError(
               "Упражнение с таким названием уже есть в каталоге",
               `«${nameExercise}» уже существует`,
            );
         }
      } catch (error) {
         if (error instanceof ServiceError) throw error;
         this.handleError("Не удалось проверить каталог упражнений", error);
      }
      try {
         return await this.trekerRepository.changeDataExerciseCatalog({ id, nameExercise });
      } catch (error) {
         this.handleError("Не удалось изменить упражнение в каталоге", error);
      }
   }
   async serializeDb(): Promise<Uint8Array> {
      return this.trekerRepository.serializeDb();
   }
   async restoreDb(fileName: string, directory: string) {
      return this.trekerRepository.restoreDb(fileName, directory);
   }
}
