import { useTreker } from "@/context/TrekerContext";
import { BackupService } from "@/service/backup";
import { ServiceError } from "@/service/errorHandler";
import { GlobalError } from "@/components/global/GlobalError";

export function useBackup() {
   const treker = useTreker();
   const backupService = new BackupService();

   function handleError(error: unknown) {
      if (error instanceof ServiceError) {
         GlobalError.show({
            message: error.message,
            error: error.error,
         });
      } else {
         GlobalError.show({
            message: `Не удалось выполнить операцию`,
            error: "Произошла непредвиденная ошибка",
         });
      }
   }
   async function handlerExport(fileNameByUser: string): Promise<"done" | "cancelled" | "error"> {
      if (!treker) return "error";
      try {
         const bytes = await treker.serializeDb();
         const saved = await backupService.exportFile(bytes, fileNameByUser);
         return saved ? "done" : "cancelled";
      } catch (error) {
         handleError(error);
         return "error";
      }
   }
   async function handlerImport(): Promise<"done" | "cancelled" | "error"> {
      if (!treker) return "error";
      try {
         const file = await backupService.pickFile();
         if (!file) return "cancelled";
         const tempBackup = await backupService.prepareTempBackup(file);
         if (!tempBackup) return "error";
         try {
            await treker.restoreDb(tempBackup.fileName, tempBackup.directory);
         } finally {
            tempBackup.cleanup();
         }
         return "done";
      } catch (error) {
         console.error(`error in handlerImport === ${error}`);
         return "error";
      }
   }
   return {
      handlerExport,
      handlerImport,
   };
}
