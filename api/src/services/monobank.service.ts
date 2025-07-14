// src/services/monobank.service.ts
import axios from "axios";

const MONOBANK_TOKEN = process.env.MONOBANK_TOKEN || "mRoOAq2S263k919y4A1FSrg";

export interface MonobankInvoice {
  invoiceUrl: string;
  invoiceId: string;
}

export async function createInvoice(
  amount: number,
  orderId: string
): Promise<MonobankInvoice> {
  const payload = {
    amount: Math.round(amount),
    ccy: 980,
    merchantPaymInfo: {
      reference: orderId,
      destination: `Payment for service #${orderId}`,
      comment: `Payment for service #${orderId}`,
      customerEmails: [],
      basketOrder: [
        {
          name: "Service payment",
          qty: 1,
          sum: Math.round(amount),
          total: Math.round(amount),
          unit: "pcs",
          code: orderId,
        },
      ],
    },
    redirectUrl: "https://myair-tickets.com/payment-success",
    webHookUrl: "https://myair-tickets.com/api/pay/monobank-webhook",
    validity: 3600,
  };

  const { data } = await axios.post(
    "https://api.monobank.ua/api/merchant/invoice/create",
    payload,
    {
      headers: {
        "X-Token": MONOBANK_TOKEN,
        "Content-Type": "application/json",
      },
    }
  );

  return {
    invoiceUrl: data.pageUrl,
    invoiceId: data.invoiceId,
  };
}
