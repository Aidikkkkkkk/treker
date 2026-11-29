import { IServiceError } from "@/types";

export class ServiceError extends Error implements IServiceError {
   public error: string;

   constructor(message: string, error: string = "") {
      super(message);

      this.name = "ServiceError";
      this.error = error;

      Object.setPrototypeOf(this, ServiceError.prototype);
   }
}
