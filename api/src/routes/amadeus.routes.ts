import {
  amadeusAuth,
  fetchLocation,
} from "@src/controllers/amadeus.controller";
import { Router } from "express";

export const crerateAmadeusRoutes = () => {
  const router = Router();

  router.get("/auth", amadeusAuth);
  router.get("/locations", fetchLocation);

  return router;
};
