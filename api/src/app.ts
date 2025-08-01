import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

import { createAmadeusRoutes } from "./routes/amadeus.routes";
import { createFlightRoutes } from "./routes/flight.routes";
import { createHotelRoutes } from "./routes/hotel.routes";
import { createGeoRoutes } from "./routes/geo.routes";
import { createGooglePlacesRoutes } from "./routes/google.places.routes";
import { createAuthRoutes } from "./routes/auth.routes";
import { createPaymentRoutes } from "./routes/Payment.routes";  
import { errorHadler } from "./middleware/error.middleware";
import cookieParser from "cookie-parser";
import sharedTicketRoutes from "./routes/shared-ticket.routes";
import payRoutes from "./routes/pay.routes";

export const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


app.use("/api/amadeus", createAmadeusRoutes());
app.use("/api/flight", createFlightRoutes());
app.use("/api/hotel", createHotelRoutes());
app.use("/api/geo", createGeoRoutes());
app.use("/api/google-places", createGooglePlacesRoutes());
app.use("/api/authentication", createAuthRoutes());
app.use("/api/pay", createPaymentRoutes());  
app.use("/shared-ticket", sharedTicketRoutes);
app.use("/api/pay", payRoutes);              


app.use(errorHadler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`server running on http://localhost:${PORT}`);
});
