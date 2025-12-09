import { AuthRoutes } from "./auth/routes";
import { CategoryRoutes } from "./category/routes";
import { FileUploadRoutes } from "./file-upload/routes";
import { ProductRoutes } from "./product/routes";
import { Router } from "express";
import { imagesRoutes } from "./images/routes";

export class AppRoutes {
  static get routes(): Router {
    const router = Router();

    router.use("/api/auth", AuthRoutes.routes);
    router.use("/api/categories", CategoryRoutes.routes);
    router.use("/api/products", ProductRoutes.routes);
    router.use("/api/upload", FileUploadRoutes.routes);
    router.use("/api/images", imagesRoutes.routes);

    return router;
  }
}
