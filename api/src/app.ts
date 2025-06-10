import express from "express";
import cors from "cors";

export const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173"],
  })
);

app.use(express.json());
app.use(express.urlencoded());

app.listen(3000, () => {
  console.log("server running on http://localhost:3000");
});
