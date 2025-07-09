import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { Separator } from "@/shared/ui/separator";
import { Label } from "@/shared/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  flightPaymentSchema,
  type FlightPayment,
} from "@/shared/validations/flight.scheme";
import {
  CreditCard,
  User,
  Mail,
  Calendar,
  Shield,
  Plane,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  Lock,
} from "lucide-react";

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
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (isOpen && selectedSeat) {
      setShowPaymentForm(true);
    } else if (isOpen && !selectedSeat) {
      onRequestSeatSelect();
    }
  }, [isOpen, selectedSeat, onRequestSeatSelect]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FlightPayment>({
    resolver: zodResolver(flightPaymentSchema),
  });

  const onSubmit = async (value: FlightPayment) => {
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log(value);
    setIsProcessing(false);
    onClose();
  };

  const paymentMethods = [
    { name: "Visa", icon: "💳", active: true },
    { name: "Mastercard", icon: "💳", active: true },
    { name: "PayPal", icon: "🅿️", active: false },
    { name: "Apple Pay", icon: "🍎", active: false },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <CreditCard className="h-5 w-5 text-primary" />
            </div>
            <DialogTitle className="text-2xl font-bold">
              Complete Your Booking
            </DialogTitle>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="h-4 w-4 text-green-500" />
            <span>Secure payment powered by 256-bit SSL encryption</span>
          </div>
        </DialogHeader>

        {showPaymentForm ? (
          <div className="space-y-6">
            {/* Flight Summary Card */}
            <Card className="border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Plane className="h-5 w-5 text-primary" />
                  Flight Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="font-medium text-foreground">
                      {flightDescription}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>Seat {selectedSeat}</span>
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
                    <Badge variant="secondary" className="mt-1">
                      Best Price
                    </Badge>
                  </div>
                </div>
                <Separator />
                <div className="flex justify-between text-sm">
                  <span>Base fare</span>
                  <span>
                    {amount} {currency}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Taxes & fees</span>
                  <span>Included</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>
                    {amount} {currency}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Payment Methods */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-3 mb-4">
                  {paymentMethods.map((method, index) => (
                    <div
                      key={index}
                      className={`p-3 border-2 rounded-lg text-center cursor-pointer transition-all ${
                        method.active
                          ? "border-primary bg-primary/5"
                          : "border-muted bg-muted/50 opacity-50"
                      }`}
                    >
                      <div className="text-2xl mb-1">{method.icon}</div>
                      <div className="text-xs font-medium">{method.name}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Payment Form */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Payment Details</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label
                        htmlFor="fullName"
                        className="flex items-center gap-2"
                      >
                        <User className="h-4 w-4" />
                        Full Name
                      </Label>
                      <Input
                        id="fullName"
                        placeholder="Enter your full name"
                        {...register("fullName")}
                        className={`h-12 ${
                          errors.fullName ? "border-destructive" : ""
                        }`}
                      />
                      {errors.fullName && (
                        <div className="flex items-center gap-1 text-sm text-destructive">
                          <AlertCircle className="h-3 w-3" />
                          {errors.fullName.message}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="flex items-center gap-2"
                      >
                        <Mail className="h-4 w-4" />
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        {...register("email")}
                        className={`h-12 ${
                          errors.email ? "border-destructive" : ""
                        }`}
                      />
                      {errors.email && (
                        <div className="flex items-center gap-1 text-sm text-destructive">
                          <AlertCircle className="h-3 w-3" />
                          {errors.email.message}
                        </div>
                      )}
                    </div>
                  </div>

                  <Separator />

                  {/* Card Information */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label
                        htmlFor="cardNumber"
                        className="flex items-center gap-2"
                      >
                        <CreditCard className="h-4 w-4" />
                        Card Number
                      </Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        {...register("cardNumber")}
                        className={`h-12 ${
                          errors.cardNumber ? "border-destructive" : ""
                        }`}
                      />
                      {errors.cardNumber && (
                        <div className="flex items-center gap-1 text-sm text-destructive">
                          <AlertCircle className="h-3 w-3" />
                          {errors.cardNumber.message}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label
                          htmlFor="expiry"
                          className="flex items-center gap-2"
                        >
                          <Calendar className="h-4 w-4" />
                          Expiry Date
                        </Label>
                        <Input
                          id="expiry"
                          placeholder="MM/YY"
                          {...register("expiry")}
                          className={`h-12 ${
                            errors.expiry ? "border-destructive" : ""
                          }`}
                        />
                        {errors.expiry && (
                          <div className="flex items-center gap-1 text-sm text-destructive">
                            <AlertCircle className="h-3 w-3" />
                            {errors.expiry.message}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="cvv"
                          className="flex items-center gap-2"
                        >
                          <Lock className="h-4 w-4" />
                          CVV
                        </Label>
                        <Input
                          id="cvv"
                          placeholder="123"
                          {...register("cvv")}
                          className={`h-12 ${
                            errors.cvv ? "border-destructive" : ""
                          }`}
                        />
                        {errors.cvv && (
                          <div className="flex items-center gap-1 text-sm text-destructive">
                            <AlertCircle className="h-3 w-3" />
                            {errors.cvv.message}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Security Notice */}
                  <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div className="text-sm">
                      <div className="font-medium text-green-800">
                        Secure Payment
                      </div>
                      <div className="text-green-600">
                        Your payment information is encrypted and secure
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-12 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing Payment...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Lock className="h-4 w-4" />
                        Pay {amount} {currency}
                      </div>
                    )}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    By completing this purchase, you agree to our Terms of
                    Service and Privacy Policy
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-8">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-center text-muted-foreground">
                Loading seat selection...
              </p>
            </CardContent>
          </Card>
        )}
      </DialogContent>
    </Dialog>
  );
};
