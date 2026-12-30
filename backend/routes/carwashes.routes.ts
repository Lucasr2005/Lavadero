import express from "express";
import { getCarwashes } from "../controllers/getCarwashes.js";
import { createCarwash } from "../controllers/createCarwash.js";
import { createCarwashService } from "../controllers/createCarwashService.js";

const router = express.Router();

router.get("/", getCarwashes);
router.post("/", createCarwash);
router.post("/services", createCarwashService);

export default router;
