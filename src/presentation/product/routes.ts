import { AuthMiddleware } from "../middlewares/auth.middleware";
import { ProductController } from "./controller";
import { ProductService } from "../services/product.service";
import { Router } from "express";

export class ProductRoutes {
  static get routes(): Router {
    const router = Router();
    const productService = new ProductService();
    const controller = new ProductController(productService);

    router.get("/", controller.getProduct);
    router.post("/", [AuthMiddleware.validateJWT], controller.createProduct);

    return router;
  }
}
