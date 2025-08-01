import { Request, Response } from "express";
import { prisma } from "@/lib/prisma";
import { TicketPdf } from "../utils/pdf/ticket.pdf";
import { renderToBuffer } from "@react-pdf/renderer";
import { sendEmailWithAttachment } from "../utils/email";

export const payController = {
  async handleMonobankWebhook(req: Request, res: Response) {
    const event = req.body;

    if (event.invoiceStatus !== "success") return res.status(200).end();

    const token = event.reference; // це orderId з Monobank (наш токен)

    const shared = await prisma.shared_tickets.findUnique({
      where: { token },
      include: { flights: true },
    });

    if (!shared || shared.paid) return res.status(200).end();

    // Генеруємо PDF
    const pdf = await renderToBuffer(
      <TicketPdf flight={shared.flights} email={shared.email || "noreply@example.com"} />
    );

    // Надсилаємо email
    if (shared.email) {
      await sendEmailWithAttachment({
        to: shared.email,
        subject: "Ваш квиток MyAir",
        text: "Оплату підтверджено. Квиток у вкладенні.",
        attachment: { filename: "ticket.pdf", content: pdf },
      });
    }

    await prisma.shared_tickets.update({
      where: { token },
      data: { paid: true },
    });

    res.status(200).end();
  },
};
