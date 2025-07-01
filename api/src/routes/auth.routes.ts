import { getMe, login, register } from "@src/controllers/auth.controller";
import { authMiddleware } from "@src/middleware/auth-middleware";
import { Router } from "express";

export const createAuthRoutes = () => {
  const router = Router();
  router.post("/login", login);
  router.post("/register", register);
  router.get("/me", authMiddleware, getMe);

  return router;
};
