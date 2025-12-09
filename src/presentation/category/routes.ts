import { AuthMiddleware } from "../middlewares/auth.middleware";
import { CategoryController } from "./controller";
import { CategoryService } from "../services/category.service";
import { Router } from "express";

export class CategoryRoutes {
  static get routes(): Router {
    const router = Router();
    const categoriService = new CategoryService();
    const controller = new CategoryController(categoriService);

    router.get("/", controller.getCategories);
    router.post("/", [AuthMiddleware.validateJWT], controller.createCategory);

    return router;
  }
}
