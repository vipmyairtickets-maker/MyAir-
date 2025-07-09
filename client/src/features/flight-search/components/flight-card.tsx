import { useCallback, useState } from "react";
import { FaChair } from "react-icons/fa";
import { Button } from "@/shared/ui/button";
import { Card, CardContent } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { Separator } from "@/shared/ui/separator";
import {
  ShoppingCart,
  PlaneTakeoff,
  CreditCard,
  Clock,
  Plane,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import { SeatSelectionModal } from "../../flight-booking/components/seat-selection.modal";
import { useReserveSeatMutation } from "@/features/flight-search/flight-search.api";
import { FlightPaymentMock } from "@/features/flight-booking/components/flight-payment.mock";
import { useAuth } from "@/features/auth/hooks/use-auth";
import type { Flight } from "../type";

export const FlightCard = ({ data }: { data: Flight }) => {
  const { user } = useAuth();
  const { addToCart, cartItems } = useCart();
  const [triggerReserveSeat] = useReserveSeatMutation();
  const [isSeatModalOpen, setIsSeatModalOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
  const [isBooking, setIsBooking] = useState(false);

  const firstItinerary = data.itineraries[0];
  const segment = firstItinerary?.segments[0];
  const arrivalSegment = firstItinerary?.segments.slice(-1)[0];

  const handleAddToCart = useCallback(() => {
    if (!user) {
      toast.error("You must be logged in to add to cart.");
      return;
    }

    const alreadyInCart = cartItems.some(
      (item) => item.id === data.id && item.type === "flight"
    );
    if (alreadyInCart) {
      toast.info("Already in cart.");
      return;
    }

    addToCart({
      id: data.id,
      type: "flight",
      name: `${segment?.departureIata} → ${arrivalSegment?.arrivalIata}`,
      price: data.price.total,
      currency: data.price.currency,
      details: {
        departureCity: segment?.departureIata,
        arrivalCity: arrivalSegment?.arrivalIata,
        departureTime: segment
          ? new Date(segment.departureAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })
          : "",
        arrivalTime: arrivalSegment
          ? new Date(arrivalSegment.arrivalAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })
          : "",
        duration: firstItinerary
          ? firstItinerary.duration
              .replace("PT", "")
              .replace("H", "h ")
              .replace("M", "m")
          : "",
        stops: firstItinerary
          ? firstItinerary.segments.length - 1 === 0
            ? "Direct"
            : `${firstItinerary.segments.length - 1} stops`
          : "",
        airlineCode: data.validatingAirlineCodes[0],
        selectedSeat,
      },
    });
    toast.success("Added to cart!");
  }, [user, addToCart, data, cartItems, selectedSeat]);

  const handleBookFlight = async () => {
    if (!user) {
      toast.error("Please log in to book a flight.");
      return;
    }
    if (!selectedSeat) {
      toast.error("Please select a seat before booking.");
      return;
    }

    setIsBooking(true);
    try {
      await triggerReserveSeat({
        flightId: data.id,
        seatNumber: selectedSeat,
        segmentId: segment?.id,
        travelerId: "1",
      }).unwrap();
      toast.success("Flight successfully booked!");
    } catch (err: any) {
      toast.error("Booking failed.");
    } finally {
      setIsBooking(false);
    }
  };

  const isInCart = cartItems.some(
    (item) => item.id === data.id && item.type === "flight"
  );

  const handleBuyNow = () => {
    if (!user) {
      toast.error("You must be logged in to proceed to payment.");
      return;
    }
    if (!selectedSeat) {
      setIsSeatModalOpen(true);
    } else {
      setIsPaymentOpen(true);
    }
  };

  const handleSeatSelectedAndContinue = (seat: string) => {
    setSelectedSeat(seat);
    setIsSeatModalOpen(false);
    setIsPaymentOpen(true);
  };

  if (!segment || !arrivalSegment) {
    return (
      <Card className="p-4 border-red-200 bg-red-50">
        <p className="text-red-600 text-sm">Error: Invalid flight data</p>
      </Card>
    );
  }

  const duration = firstItinerary.duration
    .replace("PT", "")
    .replace("H", "h ")
    .replace("M", "m");
  const departureTime = new Date(segment.departureAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const arrivalTime = new Date(arrivalSegment.arrivalAt).toLocaleTimeString(
    [],
    {
      hour: "2-digit",
      minute: "2-digit",
    }
  );
  const airlineCode = data.validatingAirlineCodes[0];
  const stops = firstItinerary.segments.length - 1;

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-purple-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm">
              {airlineCode}
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">
                {airlineCode} Airlines
              </h3>
              <p className="text-sm text-gray-500">
                {airlineCode}
                {segment.number}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold text-gray-800">
              {data.price.total} {data.price.currency}
            </div>
            <p className="text-sm text-gray-500">per person</p>
          </div>
        </div>

        {/* Flight Route */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-center">
            <div className="text-xl font-bold text-gray-800">
              {departureTime}
            </div>
            <div className="text-sm text-gray-600">{segment.departureIata}</div>
          </div>

          <div className="flex-1 flex flex-col items-center mx-4">
            <div className="flex items-center gap-2 text-purple-600 text-sm font-medium">
              <Clock className="h-4 w-4" />
              {duration}
            </div>
            <div className="flex items-center w-full my-2">
              <div className="flex-1 h-px bg-gray-300"></div>
              <Plane className="h-4 w-4 text-purple-600 mx-2" />
              <div className="flex-1 h-px bg-gray-300"></div>
            </div>
            <div className="text-xs text-gray-500">
              {stops === 0 ? "Direct" : `${stops} stop${stops > 1 ? "s" : ""}`}
            </div>
          </div>

          <div className="text-center">
            <div className="text-xl font-bold text-gray-800">{arrivalTime}</div>
            <div className="text-sm text-gray-600">
              {arrivalSegment.arrivalIata}
            </div>
          </div>
        </div>

        {/* Flight Info */}
        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <span>Seats available: {data.numberOfBookableSeats}</span>
          {selectedSeat && (
            <Badge
              variant="secondary"
              className="bg-purple-100 text-purple-700"
            >
              Seat: {selectedSeat}
            </Badge>
          )}
        </div>

        <Separator className="mb-4" />

        {/* Action Buttons */}
        <div className="space-y-2">
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (!user) {
                  toast.error("Please log in to select a seat.");
                  return;
                }
                setIsSeatModalOpen(true);
              }}
              disabled={isInCart}
              className="flex-1"
            >
              <FaChair className="mr-2 h-4 w-4 text-purple-600" />
              {selectedSeat ? `Seat: ${selectedSeat}` : "Select Seat"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleAddToCart}
              disabled={isInCart}
              className="flex-1 text-green-700 border-green-200 hover:bg-green-50 bg-transparent"
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              {isInCart ? "In Cart" : "Add to Cart"}
            </Button>
          </div>

          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={handleBookFlight}
              disabled={isBooking || isInCart}
              className="flex-1 bg-purple-700 hover:bg-purple-800"
            >
              <PlaneTakeoff className="mr-2 h-4 w-4" />
              {isBooking ? "Booking..." : "Book Now"}
            </Button>
            <Button
              size="sm"
              onClick={handleBuyNow}
              className="flex-1 bg-gray-900 hover:bg-gray-800"
            >
              <CreditCard className="mr-2 h-4 w-4" />
              Buy Now
            </Button>
          </div>
        </div>
      </CardContent>

      {/* Modals */}
      <SeatSelectionModal
        isOpen={isSeatModalOpen}
        onClose={() => setIsSeatModalOpen(false)}
        flightId={data.id}
        segmentId={segment?.id}
        onSelectSeat={handleSeatSelectedAndContinue}
        selectedSeat={selectedSeat}
      />

      {selectedSeat && (
        <FlightPaymentMock
          isOpen={isPaymentOpen}
          onClose={() => setIsPaymentOpen(false)}
          amount={data.price.total}
          currency={data.price.currency}
          flightDescription={`${segment.departureIata} → ${arrivalSegment.arrivalIata}`}
          selectedSeat={selectedSeat}
          onRequestSeatSelect={() => setIsSeatModalOpen(true)}
        />
      )}
    </Card>
  );
};
