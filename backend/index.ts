import express from "express";
import cors from "cors";
import { configDotenv } from "dotenv";

import carwhashesRouter from "./routes/carwashes.routes.js";
const app = express();
configDotenv({ quiet: true });

const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(",").map((url) => url.trim())
  : [];
app.use(cors({ origin: allowedOrigins, credentials: true }));

app.use(express.json());

app.use("/api/carwashes", carwhashesRouter);

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log("Server running on port:", PORT);
});
