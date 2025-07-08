import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { toast } from "sonner";

interface FlightPaymentMockProps {
  isOpen: boolean;
  onClose: () => void;
  amount: string;
  currency: string;
  flightDescription: string;
  selectedSeat: string | null;
  onRequestSeatSelect: () => void;
}

export const FlightPaymentMock = ({
  isOpen,
  onClose,
  amount,
  currency,
  flightDescription,
  selectedSeat,
  onRequestSeatSelect,
}: FlightPaymentMockProps) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [showPaymentForm, setShowPaymentForm] = useState(false);

  useEffect(() => {
    if (isOpen && selectedSeat) {
      setShowPaymentForm(true);
    } else if (isOpen && !selectedSeat) {
      onRequestSeatSelect();
    }
  }, [isOpen, selectedSeat, onRequestSeatSelect]);

  const handlePay = () => {
    if (!fullName || fullName.length < 3) {
      toast.error("Please enter a valid name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email.");
      return;
    }
    if (!/^\d{16}$/.test(cardNumber)) {
      toast.error("Card number must be 16 digits.");
      return;
    }
    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      toast.error("Expiry must be in MM/YY format.");
      return;
    }
    if (!/^\d{3}$/.test(cvv)) {
      toast.error("CVV must be 3 digits.");
      return;
    }

    toast.success("Payment successful!");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg">Flight Payment</DialogTitle>
        </DialogHeader>

        {showPaymentForm ? (
          <div className="flex flex-col gap-4">
            <div className="text-sm text-gray-700">
              <p>{flightDescription}</p>
              <p>
                Amount: {amount} {currency}
              </p>
              <p>Seat: {selectedSeat}</p>
            </div>

            <Input
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
            <Input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              placeholder="Card Number (16 digits)"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              maxLength={16}
            />
            <div className="flex gap-2">
              <Input
                placeholder="MM/YY"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                maxLength={5}
              />
              <Input
                placeholder="CVV"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                maxLength={3}
              />
            </div>
            <Button
              className="bg-green-600 hover:bg-green-700 text-white"
              onClick={handlePay}
            >
              Pay Now
            </Button>
          </div>
        ) : (
          <div className="text-center text-gray-600 text-sm">
            Loading seat selection...
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
