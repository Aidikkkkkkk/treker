import { File, Directory, Paths } from "expo-file-system";
import * as DocumentPicker from "expo-document-picker";
import { ServiceError } from "./errorHandler";
import { DATABASE_NAME } from "./model";

export class BackupService {
   private handleError(message: string, error: unknown): never {
      throw new ServiceError(message, error instanceof Error ? error.message : String(error));
   }
   private validateName(name?: string) {
      if (!name) throw new ServiceError("Файл не найден");
      if (!name.toLowerCase().endsWith(".db.backup")) {
         throw new ServiceError("Расширение файла должно быть db.backup");
      }
   }
   async pickFile() {
      try {
         const result = await DocumentPicker.getDocumentAsync({
            multiple: false,
            type: "*/*",
            copyToCacheDirectory: true,
         });
         console.log(`result.canceled === ${result.canceled}`);
         if (result.canceled) return;
         const asset = result.assets[0];
         console.log("asset:", JSON.stringify(asset));
         return new File(asset.uri);
      } catch (error) {
         this.handleError("Не удалось выбрать файл", error);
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
         backupFile.write(bytes);
         return true;
      } catch (error) {
         this.handleError("Не удалось создать бэкап", error);
      }
   }
   async readBackup(backupFile: File): Promise<Uint8Array> {
      try {
         if (!backupFile.exists) throw new Error("Файл бэкапа не найден");
         const bytes = await backupFile.bytes();
         const header = String.fromCharCode(...bytes.slice(0, 15));
         if (header !== "SQLite format 3") {
            throw new ServiceError("Файл не является резервной копией базы");
         }
         return bytes;
      } catch (error) {
         this.handleError("Не удалось прочитать бэкап", error);
      }
   }
}
