// src/controllers/Payment.controllers.ts
import { RequestHandler } from "express";
import { createInvoice } from "../services/monobank.service";

export const createMonobankInvoice: RequestHandler = async (req, res) => {
  const { amount, orderId } = req.body;
  if (!amount || !orderId) {
    res.status(400).json({ error: "Amount and orderId are required" });
    return;
  }

  try {
    const invoice = await createInvoice(Number(amount), orderId); 
    res.json(invoice);
  } catch (err: any) {
    res.status(500).json({ error: err.response?.data || err.message });
  }
};
