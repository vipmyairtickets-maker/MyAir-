import { Router } from "express";
import { getCities, getCountries } from "@src/controllers/geo.controller";

export const createGeoRoutes = () => {
  const router = Router();

  router.get("/countries", getCountries);
  router.get("/cities/:countryCode", getCities);

  return router;
};
