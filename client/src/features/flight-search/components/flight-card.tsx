import { useCallback, useState } from "react";
import { FaPlaneDeparture, FaChair } from "react-icons/fa";
import { Button } from "@/shared/ui/button";
import { ShoppingCart, PlaneTakeoff, CreditCard } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import { SeatSelectionModal } from "../../flight-booking/components/seat-selection.modal";
import { useReserveSeatMutation } from "@/features/flight-search/flight-search.api";
import { FlightPaymentMock } from "@/features/flight-booking/components/flight-payment.mock";
import { useAuth } from "@/features/auth/hooks/use-auth";
import type { FlightOffer } from "../type";

export const FlightCard = ({ data }: { data: FlightOffer }) => {
  const [isSeatModalOpen, setIsSeatModalOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
  const [isBooking, setIsBooking] = useState(false);

  const { user } = useAuth();
  const { addToCart, cartItems } = useCart();
  const [triggerReserveSeat] = useReserveSeatMutation();

  const firstItinerary = data.itineraries[0];
  const segment = firstItinerary?.segments[0];
  const arrivalSegment = firstItinerary?.segments.slice(-1)[0];

  if (!segment || !arrivalSegment) {
    return (
      <div className="p-6 shadow-lg rounded-2xl border border-gray-200 text-red-600">
        Error: Invalid flight data
      </div>
    );
  }

  const duration = firstItinerary.duration
    .replace("PT", "")
    .replace("H", "h ")
    .replace("M", "m");

  const departureTime = new Date(segment.departure.at).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const departureDate = new Date(segment.departure.at).toLocaleDateString();

  const arrivalTime = new Date(arrivalSegment.arrival.at).toLocaleTimeString(
    [],
    {
      hour: "2-digit",
      minute: "2-digit",
    }
  );
  const arrivalDate = new Date(arrivalSegment.arrival.at).toLocaleDateString();

  const airlineCode = data.validatingAirlineCodes[0];
  const flightOfferId = data.id;

  const handleAddToCart = useCallback(() => {
    if (!user) {
      toast.error("You must be logged in to add to cart.");
      return;
    }

    if (!flightOfferId) return;

    const alreadyInCart = cartItems.some(
      (item) => item.id === flightOfferId && item.type === "flight"
    );
    if (alreadyInCart) {
      toast.info("Already in cart.");
      return;
    }

    addToCart({
      id: flightOfferId,
      type: "flight",
      name: `${segment.departure.iataCode} → ${arrivalSegment.arrival.iataCode}`,
      price: data.price.total,
      currency: data.price.currency,
      details: {
        departureCity: segment.departure.iataCode,
        arrivalCity: arrivalSegment.arrival.iataCode,
        departureTime,
        arrivalTime,
        departureDate,
        arrivalDate,
        duration,
        stops:
          firstItinerary.segments.length - 1 === 0
            ? "Direct"
            : `${firstItinerary.segments.length - 1} stops`,
        airlineCode,
        selectedSeat,
      },
    });

    toast.success("Added to cart!");
  }, [
    user,
    addToCart,
    flightOfferId,
    segment,
    arrivalSegment,
    data.price.total,
    data.price.currency,
    departureTime,
    arrivalTime,
    departureDate,
    arrivalDate,
    duration,
    firstItinerary.segments.length,
    airlineCode,
    cartItems,
    selectedSeat,
  ]);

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
        flightId: flightOfferId,
        seatNumber: selectedSeat,
        segmentId: segment.id,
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
    (item) => item.id === flightOfferId && item.type === "flight"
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

  return (
    <div className="p-6 shadow-lg rounded-2xl border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <div className="bg-purple-600 text-white rounded-full p-2 w-12 h-12 flex justify-center items-center">
            <span className="text-xl font-bold">{airlineCode}</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-700">
              {airlineCode} Airlines
            </h3>
            <p className="text-sm text-gray-500">Premium Service</p>
          </div>
        </div>
        <div className="text-sm text-gray-500 text-right">
          <p>{segment.departure.iataCode}</p>
          <p>{arrivalSegment.arrival.iataCode}</p>
        </div>
      </div>

      <div className="flex justify-between border-b pb-4 mb-4">
        <div className="text-center">
          <p className="text-xl font-bold">{departureTime}</p>
          <p className="text-sm text-gray-500">{departureDate}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-purple-500 font-bold">{duration}</span>
          <FaPlaneDeparture className="text-purple-500" />
        </div>
        <div className="text-center">
          <p className="text-xl font-bold">{arrivalTime}</p>
          <p className="text-sm text-gray-500">{arrivalDate}</p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-gray-600">
          Price:{" "}
          <span className="text-xl font-bold text-gray-800">
            {data.price.total} {data.price.currency}
          </span>
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <Button
          variant="outline"
          onClick={() => {
            if (!user) {
              toast.error("Please log in to select a seat.");
              return;
            }
            setIsSeatModalOpen(true);
          }}
          disabled={isInCart}
        >
          <FaChair className="mr-2 text-purple-500" />
          {selectedSeat ? `Seat: ${selectedSeat}` : "Select Seat"}
        </Button>

        <Button
          className="bg-green-600 hover:bg-green-700 text-white"
          onClick={handleAddToCart}
          disabled={isInCart}
        >
          <ShoppingCart className="mr-2 w-4 h-4" />
          {isInCart ? "In Cart" : "Add to Cart"}
        </Button>

        <Button
          className="bg-purple-700 hover:bg-purple-800 text-white"
          onClick={handleBookFlight}
          disabled={isBooking || isInCart}
        >
          <PlaneTakeoff className="mr-2 w-4 h-4" />
          {isBooking ? "Booking..." : "Book Now"}
        </Button>

        <Button
          className="bg-black hover:bg-gray-800 text-white"
          onClick={handleBuyNow}
        >
          <CreditCard className="mr-2 w-4 h-4" />
          Buy Now
        </Button>
      </div>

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
          flightDescription={`Ticket payment for ${segment.departure.iataCode} → ${arrivalSegment.arrival.iataCode}`}
          selectedSeat={selectedSeat}
          onRequestSeatSelect={() => setIsSeatModalOpen(true)}
        />
      )}
    </div>
  );
};
