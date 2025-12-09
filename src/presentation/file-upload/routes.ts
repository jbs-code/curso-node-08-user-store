import { FileUploadController } from "./controller";
import { FileUploadMiddleware } from "../middlewares/fileUpload.middleware";
import { FileUploadService } from "../services/file-upload.service";
import { Router } from "express";
import { TypeMiddleware } from "../middlewares/typeMiddleware";

export class FileUploadRoutes {
  static get routes(): Router {
    const router = Router();
    const controller = new FileUploadController(new FileUploadService());

    router.use(FileUploadMiddleware.containFiles);
    router.use(TypeMiddleware.validTypes(["users", "categories", "products"]));

    router.post("/single/:type", controller.uploadFile);
    router.post("/multiple/:type", controller.uploadMultipleFiles);

    return router;
  }
}
