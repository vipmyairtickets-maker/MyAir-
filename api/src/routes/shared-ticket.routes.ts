import { Router } from "express";
import { sharedTicketController } from "../controllers/shared-ticket.controller";

const router = Router();

router.post("/:token/pay", sharedTicketController.payAndSendTicket);

export default router;
