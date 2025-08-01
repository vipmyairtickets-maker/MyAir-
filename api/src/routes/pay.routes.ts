import { Router } from "express";
import { payController } from "../controllers/pay.controller";

const router = Router();

router.post("/monobank-webhook", payController.handleMonobankWebhook);

export default router;
