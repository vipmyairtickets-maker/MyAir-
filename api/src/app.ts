import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

dotenv.config();

// Импорты роутов
import { createAmadeusRoutes } from "./routes/amadeus.routes";
import { createFlightRoutes } from "./routes/flight.routes";
import { createHotelRoutes } from "./routes/hotel.routes";
import { createGeoRoutes } from "./routes/geo.routes";
import { createGooglePlacesRoutes } from "./routes/google.places.routes";
import { createAuthRoutes } from "./routes/auth.routes";
import { createPaymentRoutes } from "./routes/Payment.routes";
import { errorHadler } from "./middleware/error.middleware";

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "http://185.198.167.170",
  "https://myair-tickets.com",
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
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Подключение роутов под /api/*
app.use("/api/amadeus",       createAmadeusRoutes());
app.use("/api/flight",        createFlightRoutes());
app.use("/api/hotel",         createHotelRoutes());
app.use("/api/geo",           createGeoRoutes());
app.use("/api/google-places", createGooglePlacesRoutes());
app.use("/api/authentication", createAuthRoutes());
app.use("/api/pay",           createPaymentRoutes());

app.use(errorHadler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`server running on http://localhost:${PORT}`);
});

export default app;
