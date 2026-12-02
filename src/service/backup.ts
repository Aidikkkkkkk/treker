import { File, Directory, PickSingleFileResult, Paths } from "expo-file-system";
import { ServiceError } from "./errorHandler";
import { DATABASE_NAME } from "./model";

interface TempBackupFile {
   fileName: string;
   directory: string;
   cleanup: () => void;
}

export class BackupService {
   private handleError(message: string, error: unknown): never {
      throw new ServiceError(message, error instanceof Error ? error.message : String(error));
   }
   async pickFile(): Promise<PickSingleFileResult | undefined> {
      try {
         const file = await File.pickFileAsync();
         console.log(file);
         if (!file) return;
         return file;
      } catch (error) {
         throw new Error("Не удалось выбрать файл");
      }
   }
   async exportFile(bytes: Uint8Array): Promise<boolean> {
      let targetDir: Directory;
      try {
         targetDir = await Directory.pickDirectoryAsync();
      } catch {
         return false;
      }
      try {
         const backupFile = targetDir.createFile(`${DATABASE_NAME}.db.backup`, "application/octet-stream");
         await backupFile.write(bytes);
         return true;
      } catch (error) {
         console.error(error, "in exportfile");
         this.handleError("Не удалось создать бэкап", error);
      }
   }

   async prepareTempBackup(backupFile: PickSingleFileResult): Promise<TempBackupFile | undefined> {
      if (backupFile.canceled || !backupFile.result) return undefined;
      const tempFileName = `temp_restore_${Date.now()}.db`;
      const tempFile = new File(Paths.cache, tempFileName);
      try {
         const bytes = await backupFile.result.bytes();
         await tempFile.write(bytes);
         return {
            fileName: tempFileName,
            directory: Paths.cache.uri,
            cleanup: () => {
               if (tempFile.exists) {
                  tempFile.delete();
               }
            },
         };
      } catch (error) {
         if (tempFile.exists) tempFile.delete();
         console.error(error, "in prepareTempBackup");
         this.handleError("Не удалось подготовить файл бэкапа", error);
      }
   }
}
