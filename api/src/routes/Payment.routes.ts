// src/routes/Payment.routes.ts
import { Router } from "express";
import { createMonobankInvoice } from "../controllers/Payment.controllers";

const router = Router();
router.post("/monobank-invoice", createMonobankInvoice);

export const createPaymentRoutes = () => router;
