import { Router } from "express";
import { getCities, getCountries } from "../controllers/geo.controller";

export const createGeoRoutes = () => {
  const router = Router();

  router.get("/countries", getCountries);
  router.get("/cities/:countryCode", getCities);

  return router;
};
