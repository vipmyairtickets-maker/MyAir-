import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { Request, Response } from "express";
import asyncHandler from "express-async-handler";
import { fetchCountries } from "../services/country.service";
import { locationValidation } from "@src/validations/amadeus.scheme";
import { getLocation } from "@src/services/amadeus.service";

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let citiesData: any[] = [];

try {
  const citiesRaw = fs.readFileSync(
    path.join(__dirname, "../data/cities.json"),
    "utf-8"
  );
  citiesData = JSON.parse(citiesRaw);
  console.log(`✅ Loaded ${citiesData.length} cities`);
} catch (err) {
  console.error("❌ Failed to read or parse cities.json:", err);
}

export const getCountries = asyncHandler(
  async (req: Request, res: Response) => {
    const countries = await fetchCountries();
    res.json({ data: countries });
  }
);

export const getCities = asyncHandler(async (req: Request, res: Response) => {
  console.log("📍 getCities called with:", req.params);
  const { countryCode } = req.params;

  if (!countryCode) {
    res.status(400).json({ error: "countryCode is required" });
    return;
  }

  const cities = citiesData.filter(
    (city: any) => city.country_code === countryCode
  );

  res.json({ data: cities });
});

export const fetchLocation = asyncHandler(
  async (req: Request, res: Response) => {
    const validationValues = locationValidation.parse(req.query);

    const locations = await getLocation(validationValues);

    res.json(locations);
  }
);
