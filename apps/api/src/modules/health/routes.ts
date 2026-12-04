import { Router } from "express";
import { requireAuth, requireRole } from "../../middleware/auth";
import { deepHealth } from "./controller";

export const healthRouter: Router = Router();

healthRouter.get("/deep", requireAuth, requireRole("ADMIN"), deepHealth);
