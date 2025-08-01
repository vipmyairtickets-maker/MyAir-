import { prisma } from "@/lib/prisma";
import { TicketPdf } from "../utils/pdf/ticket.pdf";
import { renderToBuffer } from "@react-pdf/renderer";
import { sendEmailWithAttachment } from "../utils/email";

export const sharedTicketService = {
  async payAndEmail(token: string, email: string) {
    const shared = await prisma.shared_tickets.findUnique({
      where: { token },
      include: { flights: true },
    });

    if (!shared || shared.paid) {
      throw new Error("Ticket not found or already paid");
    }

    const pdf = await renderToBuffer(<TicketPdf flight={shared.flights} email={email} />);

    await sendEmailWithAttachment({
      to: email,
      subject: "Ваш квиток MyAir",
      text: "Дякуємо за оплату! Ваш квиток у вкладенні.",
      attachment: {
        filename: "ticket.pdf",
        content: pdf,
      },
    });

    await prisma.shared_tickets.update({
      where: { token },
      data: { paid: true, email },
    });
  },
};
