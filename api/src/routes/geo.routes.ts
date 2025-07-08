import { Router } from "express";
import {
  fetchLocation,
  getCities,
  getCountries,
} from "@src/controllers/geo.controller";

export const createGeoRoutes = () => {
  const router = Router();

  router.get("/countries", getCountries);
  router.get("/cities/:countryCode", getCities);
  router.get("/locations", fetchLocation);

  return router;
};
