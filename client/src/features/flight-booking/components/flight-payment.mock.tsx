import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { Separator } from "@/shared/ui/separator";
import { Plane, MapPin, Clock, Shield, ExternalLink } from "lucide-react";
import axios from "axios";
import type { PassengerData } from "../../flight-search/components/PassengerForm.modal";

// Fixed USD → UAH rate (change as needed)
const USD_TO_UAH = 40;

interface FlightPaymentMonobankProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  currency: string;
  flightDescription: string;
  selectedSeat: string | null;
  onRequestSeatSelect: () => void;
  passengers?: PassengerData[]; // Просто принимаем, не деструктурируем!
}

export const FlightPaymentMonobank = (props: FlightPaymentMonobankProps) => {
  const {
    isOpen,
    onClose,
    amount,
    currency,
    flightDescription,
    selectedSeat,
    onRequestSeatSelect,
    // passengers НЕ деструктурируем, чтобы не было warning!
  } = props;

  const [monoLoading, setMonoLoading] = useState(false);
  const [monoUrl, setMonoUrl] = useState<string | null>(null);
  const [monoError, setMonoError] = useState<string | null>(null);

  let uahAmount: number | null = null;
  let rateInfo = "";

  if (currency.toUpperCase() === "UAH" || currency === "₴") {
    uahAmount = Math.round(Number(amount));
    rateInfo = "";
  } else if (currency.toUpperCase() === "USD" || currency === "$") {
    uahAmount = Math.round(Number(amount) * USD_TO_UAH);
    rateInfo = `Exchange rate ${USD_TO_UAH} UAH/$`;
  } else {
    rateInfo = `Currency ${currency} is not supported`;
  }

  useEffect(() => {
    if (isOpen && !selectedSeat) {
      onRequestSeatSelect();
    }
  }, [isOpen, selectedSeat, onRequestSeatSelect]);

  useEffect(() => {
    if (monoUrl) window.location.href = monoUrl;
  }, [monoUrl]);

  const handleMonobankPay = async () => {
    if (!uahAmount) return;
    setMonoLoading(true);
    setMonoError(null);
    setMonoUrl(null);
    try {
      const amountInKopecks = uahAmount * 100;
      const resp = await axios.post("/api/pay/monobank-invoice", {
        amount: amountInKopecks,
        orderId: `order-${Date.now()}`,
        // passengers не отправляем!
      });
      setMonoUrl(resp.data.invoiceUrl);
    } catch (err: any) {
      setMonoError(
        err?.response?.data?.error?.errText ||
        err?.response?.data?.error ||
        "Error creating Monobank link"
      );
    } finally {
      setMonoLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Plane className="h-5 w-5 text-primary" />
            </div>
            <DialogTitle className="text-2xl font-bold">
              Pay for Your Order via Monobank
            </DialogTitle>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="h-4 w-4 text-green-500" />
            <span>Secure payment powered by Monobank</span>
          </div>
        </DialogHeader>

        <Card className="border-primary/20 mb-4">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              Order Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="font-medium text-foreground">{flightDescription}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>Seat: {selectedSeat}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>Economy Class</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">
                  {amount} {currency}
                </div>
                <div className="text-lg text-muted-foreground">
                  {uahAmount
                    ? `${uahAmount} ₴`
                    : rateInfo || "Converting..."}
                </div>
                <Badge variant="secondary" className="mt-1">
                  Best Price
                </Badge>
              </div>
            </div>
            <Separator />
            <div className="flex justify-between text-sm">
              <span>Total to pay</span>
              <span>
                {uahAmount
                  ? `${uahAmount} ₴`
                  : rateInfo || "Converting..."}
              </span>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col items-center gap-2">
          <Button
            onClick={handleMonobankPay}
            disabled={monoLoading || !uahAmount}
            className="w-full bg-gradient-to-r from-lime-600 to-green-500 text-white font-semibold"
            type="button"
          >
            {monoLoading
              ? "Creating payment link..."
              : `Pay via Monobank (${uahAmount ? `${uahAmount}₴` : "..."})`}
          </Button>
          {rateInfo && (
            <div className="text-gray-500 text-xs mt-1">{rateInfo}</div>
          )}
          {monoError && (
            <div className="text-red-600 text-sm mt-1">{monoError}</div>
          )}
          {monoUrl && (
            <a
              href={monoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-700 font-semibold underline mt-3 flex items-center gap-2"
            >
              <ExternalLink className="h-4 w-4" />
              Go to Monobank payment page
            </a>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
