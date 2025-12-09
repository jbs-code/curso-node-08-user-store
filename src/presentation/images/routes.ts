import { ImagesController } from "./controller";
import { Router } from "express";

export class imagesRoutes {
  static get routes(): Router {
    const router = Router();
    const controller = new ImagesController();
    

    router.get("/:type/:img", controller.getImage);

    return router;
  }
}
