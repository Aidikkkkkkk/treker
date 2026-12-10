import { File, Directory, PickSingleFileResult, Paths } from "expo-file-system";
import { ServiceError } from "./errorHandler";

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
         if (!file) return;
         return file;
      } catch (error) {
         throw new Error("Не удалось выбрать файл");
      }
   }
   async exportFile(bytes: Uint8Array, fileNameByUser: string): Promise<boolean> {
      const valFileNameByUser = fileNameByUser
         .replace(/[^a-zA-Zа-яА-ЯёЁ0-9\s]/g, "")
         .replace(/\s+/g, " ")
         .trim()
         .slice(0, 10);
      let targetDir: Directory;
      try {
         targetDir = await Directory.pickDirectoryAsync();
      } catch {
         return false;
      }
      try {
         const backupFile = targetDir.createFile(`${valFileNameByUser}.db.backup`, "application/octet-stream");
         await backupFile.write(bytes);
         return true;
      } catch (error) {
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
         this.handleError("Не удалось подготовить файл бэкапа", error);
      }
   }
}
