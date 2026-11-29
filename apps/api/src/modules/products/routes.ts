import { Router } from "express";
import { requireAuth, requireRole } from "../../middleware/auth";
import * as productController from "./controller";

export const productsRouter: Router = Router();

// public reads — order matters: literal paths before "/:id"
productsRouter.get("/search", productController.search);
productsRouter.get("/", productController.list);
productsRouter.get("/:id/reviews", productController.listReviews);
productsRouter.get("/:id/recommendations", productController.recommendations);
productsRouter.get("/:id", productController.get);

// reviews — any authenticated user
productsRouter.post(
  "/:id/reviews",
  requireAuth,
  productController.createReview,
);

// admin-only writes
productsRouter.post(
  "/",
  requireAuth,
  requireRole("ADMIN"),
  productController.create,
);
productsRouter.put(
  "/:id",
  requireAuth,
  requireRole("ADMIN"),
  productController.update,
);
productsRouter.delete(
  "/:id",
  requireAuth,
  requireRole("ADMIN"),
  productController.remove,
);
