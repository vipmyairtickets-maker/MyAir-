import { Request, Response } from "express";
import { sharedTicketService } from "../services/shared-ticket.service";

export const sharedTicketController = {
  async payAndSendTicket(req: Request, res: Response) {
    const { token } = req.params;
    const { email } = req.body;

    if (!email || typeof email !== "string") {
      return res.status(400).json({ error: "Invalid email" });
    }

    try {
      await sharedTicketService.payAndEmail(token, email);
      res.status(200).json({ success: true });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Payment or email failed" });
    }
  },
};
