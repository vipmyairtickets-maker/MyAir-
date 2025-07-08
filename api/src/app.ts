import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

dotenv.config();

import { createAmadeusRoutes } from "./routes/amadeus.routes";
import { createFlightRoutes } from "./routes/flight.routes";
import { createHotelRoutes } from "./routes/hotel.routes";
import { errorHadler } from "./middleware/error.middleware";
import { createGeoRoutes } from "./routes/geo.routes";
import { createGooglePlacesRoutes } from "./routes/google.places.routes";
import { createAuthRoutes } from "./routes/auth.routes";

export const app = express();


const allowedOrigins = [
  "http://localhost:5173",
  "http://185.198.167.170:5173"
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/amadeus", createAmadeusRoutes());
app.use("/flight", createFlightRoutes());
app.use("/hotel", createHotelRoutes());
app.use("/geo", createGeoRoutes());
app.use("/google-places", createGooglePlacesRoutes());
app.use("/authentication", createAuthRoutes());

app.use(errorHadler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`server running on http://localhost:${PORT}`);
});
