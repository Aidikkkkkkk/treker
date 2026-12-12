import * as SQLite from "expo-sqlite";
import {
   IWorkoutResult,
   IExerciseResult,
   IDtoRep,
   IDtoExercise,
   IDtoWorkout,
   IDtoExerciseCatalog,
   IRepResult,
   IDtoWeek,
   IWeekResult,
   IExerciseCatalogResult,
   IExerciseCatalogUsage,
   IDtoExerciseCatalogChange,
   IDtoExerciseChange,
   IDtoRepChange,
   IDtoWeekChange,
   IDtoWorkoutChange,
   ILastRepsExerciseResult,
   IDtoLastRepsExercise,
   IExerciseWeightResult,
} from "@/types";
export class TrekerRepository {
   private db: SQLite.SQLiteDatabase;

   constructor(db: SQLite.SQLiteDatabase) {
      this.db = db;
   }
   async insertToWeek(dto: IDtoWeek) {
      const result = await this.db.runAsync(`INSERT INTO week (intensity) VALUES (?)`, [dto.intensity]);
      return result.lastInsertRowId;
   }
   async insertToWorkout(dto: IDtoWorkout) {
      const result = await this.db.runAsync(`INSERT INTO workout (dateWorkout,week_id) VALUES (?,?)`, [
         dto.dateWorkout,
         dto.week_id,
      ]);
      return result.lastInsertRowId;
   }
   async insertToExercise(dto: IDtoExercise) {
      const result = await this.db.runAsync(`INSERT INTO exercise (workout_id, exercise_catalog_id) VALUES (?, ?)`, [
         dto.workout_id,
         dto.exercise_catalog_id,
      ]);
      return result.lastInsertRowId;
   }
   async insertToRep(dto: IDtoRep) {
      const result = await this.db.runAsync(`INSERT INTO rep (exercise_id, reps, weight,time) VALUES (?, ?, ?,?)`, [
         dto.exercise_id,
         dto.reps,
         dto.weight,
         dto.time,
      ]);
      return result.lastInsertRowId;
   }
   async insertToExerciseCatalog(dto: IDtoExerciseCatalog) {
      const result = await this.db.runAsync(`INSERT INTO exercise_catalog (nameExercise) VALUES (?)`, [
         dto.nameExercise,
      ]);
      return result.lastInsertRowId;
   }
   async getAllRowsWeeks() {
      return await this.db.getAllAsync<IWeekResult>(
         `SELECT
            w.id,
            w.intensity,
            MIN(work.dateWorkout) AS minDate,
            MAX(work.dateWorkout) AS maxDate,
            MAX(work.dateWorkout) AS dateWorkout,
            ROW_NUMBER() OVER (
               ORDER BY COALESCE(MAX(work.dateWorkout), strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) ASC, w.id ASC
            ) AS weekNumber
         FROM week AS w
         LEFT JOIN workout AS work ON w.id = work.week_id
         GROUP BY w.id
         ORDER BY COALESCE(MAX(work.dateWorkout), strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) DESC, w.id DESC`,
      );
   }
   async getAllRowsWorkouts(week_id: number) {
      return (await this.db.getAllAsync(
         `SELECT
            work.*,
            w.intensity
          FROM workout AS work
          INNER JOIN week AS w ON work.week_id = w.id
          WHERE work.week_id = ?
          ORDER BY work.dateWorkout DESC`,
         [week_id],
      )) as IWorkoutResult[];
   }
   async getAllRowsExercises(workout_id: number) {
      return (await this.db.getAllAsync(
         `SELECT
            e.id,
            e.workout_id,
            e.exercise_catalog_id,
            c.nameExercise
          FROM exercise AS e
          INNER JOIN exercise_catalog AS c ON e.exercise_catalog_id = c.id
          WHERE e.workout_id = ?`,
         [workout_id],
      )) as IExerciseResult[];
   }
   async getRepsLastExercise(dto: IDtoLastRepsExercise) {
      return await this.db.getAllAsync<ILastRepsExerciseResult>(
         `
         SELECT r.reps, r.weight
         FROM rep AS r
         WHERE r.exercise_id = (
            SELECT e2.id
            FROM workout AS work2
            INNER JOIN week AS w ON w.id = work2.week_id
            INNER JOIN exercise AS e2 ON e2.workout_id = work2.id
            WHERE w.intensity = ?
              AND work2.id <> ?
              AND e2.exercise_catalog_id = ?
              AND EXISTS (SELECT 1 FROM rep AS r2 WHERE r2.exercise_id = e2.id)
            ORDER BY work2.dateWorkout DESC, e2.id DESC
            LIMIT 1
         )
         ORDER BY r.time ASC
         `,
         [dto.intensity, dto.currentWorkoutId, dto.exerciseCatalogId],
      );
   }
   async getAllRowsReps(exercise_id: number) {
      return (await this.db.getAllAsync("SELECT * FROM rep WHERE exercise_id = ?", [exercise_id])) as IRepResult[];
   }
   async getAllRowsExerciseCatalog() {
      return (await this.db.getAllAsync("SELECT * FROM exercise_catalog")) as IExerciseCatalogResult[];
   }
   async getRowExerciseCatalogByName(nameExercise: string) {
      return (await this.db.getFirstAsync("SELECT * FROM exercise_catalog WHERE nameExercise = ? COLLATE NOCASE", [
         nameExercise,
      ])) as IExerciseCatalogResult | null;
   }
   async getExerciseCatalogUsage(id: number) {
      const usage = await this.db.getFirstAsync<IExerciseCatalogUsage>(
         `SELECT
            COUNT(DISTINCT e.id) AS exercises,
            COUNT(DISTINCT e.workout_id) AS workouts,
            COUNT(r.id) AS reps
         FROM exercise AS e
         LEFT JOIN rep AS r ON r.exercise_id = e.id
         WHERE e.exercise_catalog_id = ?`,
         [id],
      );
      return usage ?? { exercises: 0, workouts: 0, reps: 0 };
   }
   async getExerciseWeights(nameExercise: string) {
      return (await this.db.getAllAsync(
         `SELECT
            MAX(r.weight) AS weight,
            work.dateWorkout AS dateWorkout,
            w.intensity AS intensity
          FROM rep AS r
          INNER JOIN exercise AS e ON e.id = r.exercise_id
          INNER JOIN workout AS work ON work.id = e.workout_id
          INNER JOIN week AS w ON w.id = work.week_id
          INNER JOIN exercise_catalog AS c ON c.id = e.exercise_catalog_id
          WHERE c.nameExercise = ? COLLATE NOCASE
            AND r.weight IS NOT NULL
          GROUP BY work.id
          ORDER BY work.dateWorkout ASC, work.id ASC`,
         [nameExercise],
      )) as IExerciseWeightResult[];
   }
   async deleteWeek(id: number) {
      return await this.db.runAsync("DELETE FROM week WHERE id = ?", [id]);
   }
   async deleteWorkout(id: number) {
      return await this.db.runAsync("DELETE FROM workout WHERE id = ?", [id]);
   }
   async deleteExercise(id: number) {
      return await this.db.runAsync("DELETE FROM exercise WHERE id = ?", [id]);
   }
   async deleteRep(id: number) {
      return await this.db.runAsync("DELETE FROM rep WHERE id = ?", [id]);
   }
   async deleteFromExerciseCatalog(id: number) {
      return await this.db.runAsync("DELETE FROM exercise_catalog WHERE id = ?", [id]);
   }
   async changeDataWeek(dto: IDtoWeekChange) {
      return await this.db.runAsync("UPDATE week SET intensity = ? WHERE id = ?", [dto.intensity, dto.id]);
   }
   async changeDataWorkout(dto: IDtoWorkoutChange) {
      return await this.db.runAsync("UPDATE workout SET dateWorkout = ? WHERE id = ?", [dto.dateWorkout, dto.id]);
   }
   async changeDataExercise(dto: IDtoExerciseChange) {
      return await this.db.runAsync("UPDATE exercise SET exercise_catalog_id = ? WHERE id = ?", [
         dto.exercise_catalog_id,
         dto.id,
      ]);
   }
   async changeDataExerciseCatalog(dto: IDtoExerciseCatalogChange) {
      return await this.db.runAsync("UPDATE exercise_catalog SET nameExercise = ? WHERE id = ?", [
         dto.nameExercise,
         dto.id,
      ]);
   }
   async changeDataRep(dto: IDtoRepChange) {
      return await this.db.runAsync("UPDATE rep SET reps = ?, weight = ? WHERE id = ?", [dto.reps, dto.weight, dto.id]);
   }
   async serializeDb(): Promise<Uint8Array> {
      return this.db.serializeAsync();
   }
   async restoreDb(fileName: string, directory: string): Promise<void> {
      const source = await SQLite.openDatabaseAsync(fileName, undefined, directory);
      try {
         await this.db.execAsync("PRAGMA journal_mode = DELETE;");
         await SQLite.backupDatabaseAsync({
            sourceDatabase: source,
            destDatabase: this.db,
         });
      } finally {
         await source.closeAsync();
      }
      await this.db.execAsync("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;");
   }
}
