import express from "express";
import cors from "cors";
import { crerateAmadeusRoutes } from "@src/routes/amadeus.routes";
import dotenv from "dotenv";
import { errorHadler } from "@src/middleware/error.middleware";

dotenv.config();

export const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/amadeus", crerateAmadeusRoutes());

app.use(errorHadler);

app.listen(3000, () => {
  console.log("server running on http://localhost:3000");
});
