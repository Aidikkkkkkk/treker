import { File } from "expo-file-system";
import * as DocumentPicker from "expo-document-picker";
import { ServiceError } from "./errorHandler";

export class Backup {
   private handleError(message: string, error: unknown): never {
      throw new ServiceError(message, error instanceof Error ? error.message : String(error));
   }
   private validateFile(path: string) {
      const extensions = path.split(".");
      if (extensions.pop()?.toLowerCase() !== "backup" && extensions[extensions.length - 2].toLowerCase() !== "db")
         new ServiceError("Расширение файла должно быть db.backup");
      if (!path) new ServiceError("Файл не найден");
      return extensions.slice(0, -1).join(".");
   }

   async pickFile() {
      try {
         const result = await DocumentPicker.getDocumentAsync({ multiple: false });
         if (result.canceled) return;
         const { uri } = result.assets[0];
         const validateUri = this.validateFile(uri);
         const file = new File(validateUri);
         return file;
      } catch (error) {
         this.handleError("Не удалось выбрать файл", error);
      }
   }
   async exportFile(pathFileDb: string) {
      const validatePathDb = this.validateFile(pathFileDb);
      const backupFile = new File(`${validatePathDb}.backup`);
      return backupFile;
   }
   async importFile(backupFilePath: string) {
      const validatePathBackup = this.validateFile(backupFilePath);
      const backupFile = new File(validatePathBackup);
      return backupFile;
   }
}
