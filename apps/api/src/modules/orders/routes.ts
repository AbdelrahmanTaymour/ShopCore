import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import {
  cancelOrderHandler,
  checkout,
  listMine,
  retryCheckoutHandler,
} from "./controller";

export const ordersRouter: Router = Router();

ordersRouter.use(requireAuth); // every order route requires login
ordersRouter.post("/checkout", checkout);
ordersRouter.post("/:id/cancel", cancelOrderHandler);
ordersRouter.post("/:id/retry-checkout", retryCheckoutHandler);
ordersRouter.get("/", listMine);
