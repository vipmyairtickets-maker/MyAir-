import { useCallback, useState } from "react";
import { FaChair } from "react-icons/fa";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { Separator } from "@/shared/ui/separator";
import {
  ShoppingCart,
  PlaneTakeoff,
  CreditCard,
  Clock,
  Plane,
  MapPin,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Share2,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import { SeatSelectionModal } from "../../flight-booking/components/seat-selection.modal";
import { useReserveSeatMutation } from "@/features/flight-search/flight-search.api";
import { FlightPaymentMonobank } from "@/features/flight-booking/components/flight-payment.mock";
import { useAuth } from "@/features/auth/hooks/use-auth";
import type { Flight } from "../type";

export const FlightCard = ({ data }: { data: Flight }) => {
  const { user } = useAuth();
  const discountPercent = 35;
  const rawDiscountedTotal = Number(data.price.total) * (1 - discountPercent / 100);
  const priceWithDiscount = Number(rawDiscountedTotal.toFixed(2));
  const { addToCart, cartItems } = useCart();
  const [triggerReserveSeat] = useReserveSeatMutation();
  const [isSeatModalOpen, setIsSeatModalOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
  const [isBooking, setIsBooking] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  const firstSegment = data.itineraries[0]?.segments[0];

  const formatDuration = (duration: string) => {
    return duration.replace("PT", "").replace("H", "h ").replace("M", "m");
  };

  const formatTime = (dateTime: string) => {
    return new Date(dateTime).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDate = (dateTime: string) => {
    return new Date(dateTime).toLocaleDateString([], {
      month: "short",
      day: "numeric",
    });
  };

  const getTotalStops = useCallback(() => {
    let totalCalculatedStops = 0;
    data.itineraries.forEach(itinerary => {
        const stopsInItinerary = itinerary.segments.length > 0 ? itinerary.segments.length - 1 : 0;
        totalCalculatedStops += stopsInItinerary;
    });
    return totalCalculatedStops;
  }, [data.itineraries]);

  const getRouteDescription = () => {
    const firstItinerary = data.itineraries[0];
    const lastItinerary = data.itineraries[data.itineraries.length - 1];
    const origin = firstItinerary?.segments[0]?.departureIata;
    const destination =
      lastItinerary?.segments[lastItinerary.segments.length - 1]?.arrivalIata;
    return `${origin} → ${destination}`;
  };

  const formatTotalFlightDuration = useCallback(() => {
    let totalMilliseconds = 0;
    data.itineraries.forEach(itinerary => {
      const durationString = itinerary.duration;
      const hoursMatch = durationString.match(/(\d+)H/);
      const minutesMatch = durationString.match(/(\d+)M/);
      const hours = hoursMatch ? parseInt(hoursMatch[1], 10) : 0;
      const minutes = minutesMatch ? parseInt(minutesMatch[1], 10) : 0;
      totalMilliseconds += (hours * 60 * 60 * 1000) + (minutes * 60 * 1000);
    });
    const totalHours = Math.floor(totalMilliseconds / (1000 * 60 * 60));
    const remainingMinutes = Math.round((totalMilliseconds % (1000 * 60 * 60)) / (1000 * 60));
    return remainingMinutes === 0
      ? `${totalHours}h`
      : `${totalHours}h ${remainingMinutes}m`;
  }, [data.itineraries]);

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
      name: getRouteDescription(),
      price: priceWithDiscount,
      currency: data.price.currency,
      details: {
        itineraries: data.itineraries.length,
        totalStops: getTotalStops(),
        airlineCode: data.validatingAirlineCodes[0],
        selectedSeat,
      },
    });
    toast.success("Added to cart!");
  }, [user, addToCart, data, cartItems, selectedSeat, getTotalStops, getRouteDescription]);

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
        segmentId: firstSegment?.id,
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

  const handleShare = async () => {
    if (!selectedSeat) {
      toast.error("Select a seat first.");
      return;
    }
    setIsSharing(true);
    try {
      const response = await fetch("/api/share/generate-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          flightId: data.id,
          selectedSeat,
          price: priceWithDiscount,
        }),
      });
      const result = await response.json();
      if (result?.token) {
        const link = `${window.location.origin}/shared/ticket/${result.token}`;
        await navigator.clipboard.writeText(link);
        toast.success("Link copied to clipboard!");
      } else {
        throw new Error("Invalid response");
      }
    } catch (err) {
      toast.error("Failed to generate share link.");
    } finally {
      setIsSharing(false);
    }
  };

  const airlineCode = data.validatingAirlineCodes[0];
  const isRoundTrip = data.itineraries.length > 1;

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start md:items-center gap-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="bg-purple-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm">
              {airlineCode}
            </div>
            <div>
              <CardTitle className="text-base sm:text-lg">{airlineCode} Airlines</CardTitle>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-xs">
                  {isRoundTrip ? "Round Trip" : "One Way"}
                </Badge>
                <span className="text-xs text-gray-500">
                  {data.itineraries.length} itinerary{data.itineraries.length > 1 ? "ies" : ""}
                </span>
                <span className="text-xs text-gray-500">
                  • {getTotalStops()} stop{getTotalStops() !== 1 ? "s" : ""}
                </span>
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <span className="line-through text-gray-400 text-base">
                {data.price.total} {data.price.currency}
              </span>
              <span className="text-purple-700">
                {priceWithDiscount} {data.price.currency}
              </span>
            </div>
            <p className="text-sm text-gray-500">
              total price
              <span className="text-green-700 font-bold ml-2">-35%</span>
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Основная информация о рейсе (время, длительность, аэропорты) */}
        {/* На мобилке элементы будут располагаться вертикально, на больших экранах - горизонтально */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg">
            <div className="text-center flex-1 py-2 sm:py-0">
                <div className="text-base sm:text-lg font-bold text-gray-800">
                    {formatTime(data.itineraries[0].segments[0].departureAt)}
                </div>
                <div className="text-sm font-semibold text-purple-600">
                    {data.itineraries[0].segments[0].departureIata}
                </div>
                <div className="text-xs text-gray-500">
                    {formatDate(data.itineraries[0].segments[0].departureAt)}
                </div>
            </div>

            {/* Разделитель только для мобильной версии, когда элементы стекируются */}
            <div className="sm:hidden w-full h-px bg-gray-200 my-2"></div>

            <div className="flex-1 flex flex-col items-center px-2 sm:px-4 py-2 sm:py-0">
                <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium text-gray-600">
                    <span>Total Duration</span>
                </div>
                <div className="flex items-center w-full my-1 sm:my-2">
                    <div className="flex-1 h-px bg-gray-300"></div>
                    <div className="mx-1 sm:mx-2 p-1 bg-purple-100 rounded-full">
                        <Plane className="h-3 w-3 text-purple-600" />
                    </div>
                    <div className="flex-1 h-px bg-gray-300"></div>
                </div>
                <div className="text-xs text-gray-500">
                    {formatTotalFlightDuration()}
                </div>
            </div>

            {/* Разделитель только для мобильной версии */}
            <div className="sm:hidden w-full h-px bg-gray-200 my-2"></div>

            <div className="text-center flex-1 py-2 sm:py-0">
                <div className="text-base sm:text-lg font-bold text-gray-800">
                    {formatTime(data.itineraries[data.itineraries.length - 1].segments[data.itineraries[data.itineraries.length - 1].segments.length - 1].arrivalAt)}
                </div>
                <div className="text-sm font-semibold text-purple-600">
                    {data.itineraries[data.itineraries.length - 1].segments[data.itineraries[data.itineraries.length - 1].segments.length - 1].arrivalIata}
                </div>
                <div className="text-xs text-gray-500">
                    {formatDate(data.itineraries[data.itineraries.length - 1].segments[data.itineraries[data.itineraries.length - 1].segments.length - 1].arrivalAt)}
                </div>
            </div>
        </div>

        {/* Кнопка "View Flight Details" */}
        <Button
          variant="ghost"
          onClick={() => setShowDetails(!showDetails)}
          className="w-full text-purple-600 hover:text-purple-800 text-sm sm:text-base"
        >
          {showDetails ? (
            <>
              Hide Flight Details <ChevronUp className="ml-2 h-4 w-4" />
            </>
          ) : (
            <>
              View Flight Details <ChevronDown className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>

        {showDetails && (
          <div className="space-y-6 pt-4 border-t border-gray-200 mt-4">
            {data.itineraries.map((itinerary, itineraryIndex) => (
              <div key={`itinerary-${itineraryIndex}`} className="space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
                  <h4 className="font-semibold text-gray-700 text-base sm:text-lg">
                    {isRoundTrip
                      ? itineraryIndex === 0
                        ? "Outbound"
                        : "Return"
                      : "Flight"}
                  </h4>
                  <div className="flex items-center gap-2 text-sm text-purple-600">
                    <Clock className="h-4 w-4" />
                    <span className="font-medium">
                      {formatDuration(itinerary.duration)}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {itinerary.segments.map((segment, segmentIndex) => (
                    <div key={`segment-${segment.id}`} className="relative">
                      {/* Детали сегмента - адаптация аналогично верхней секции времени/аэропортов */}
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg">
                        <div className="text-center flex-1 py-2 sm:py-0">
                          <div className="text-base sm:text-lg font-bold text-gray-800">
                            {formatTime(segment.departureAt)}
                          </div>
                          <div className="text-sm font-semibold text-purple-600">
                            {segment.departureIata}
                          </div>
                          <div className="text-xs text-gray-500">
                            {formatDate(segment.departureAt)}
                          </div>
                          {segment.departureTerminal && (
                            <Badge variant="outline" className="mt-1 text-xs">
                              T{segment.departureTerminal}
                            </Badge>
                          )}
                        </div>

                        {/* Разделитель для мобильных */}
                        <div className="sm:hidden w-full h-px bg-gray-200 my-2"></div>

                        <div className="flex-1 flex flex-col items-center px-2 sm:px-4 py-2 sm:py-0">
                          <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium text-gray-600">
                            <span>
                              {segment.carrierCode}
                              {segment.number}
                            </span>
                            <span>•</span>
                            <span>{segment.aircraftCode}</span>
                          </div>
                          <div className="flex items-center w-full my-1 sm:my-2">
                            <div className="flex-1 h-px bg-gray-300"></div>
                            <div className="mx-1 sm:mx-2 p-1 bg-purple-100 rounded-full">
                              <Plane className="h-3 w-3 text-purple-600" />
                            </div>
                            <div className="flex-1 h-px bg-gray-300"></div>
                          </div>
                          <div className="text-xs text-gray-500">
                            {formatDuration(segment.duration)}
                          </div>
                        </div>

                        {/* Разделитель для мобильных */}
                        <div className="sm:hidden w-full h-px bg-gray-200 my-2"></div>

                        <div className="text-center flex-1 py-2 sm:py-0">
                          <div className="text-base sm:text-lg font-bold text-gray-800">
                            {formatTime(segment.arrivalAt)}
                          </div>
                          <div className="text-sm font-semibold text-purple-600">
                            {segment.arrivalIata}
                          </div>
                          <div className="text-xs text-gray-500">
                            {formatDate(segment.arrivalAt)}
                          </div>
                          {segment.arrivalTerminal && (
                            <Badge variant="outline" className="mt-1 text-xs">
                              T{segment.arrivalTerminal}
                            </Badge>
                          )}
                        </div>
                      </div>

                      {segmentIndex < itinerary.segments.length - 1 && (
                        <div className="flex items-center justify-center py-2">
                          <div className="flex items-center gap-2 text-xs text-gray-500 bg-white px-3 py-1 rounded-full border">
                            <MapPin className="h-3 w-3" />
                            <span>Connection</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {itineraryIndex < data.itineraries.length - 1 && (
                  <Separator className="my-4" />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Блок с дополнительной информацией (stops, seats, class, baggage) */}
        {/* На мобилке сетка 2x2, на md 4x1 */}
        <div className="bg-purple-50 p-4 rounded-lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-center w-full">
            <div className="col-span-1"> {/* Явное указание span для ясности */}
              <div className="font-medium text-gray-700">Total Stops</div>
              <div className="text-purple-600 font-semibold">
                {getTotalStops()}
              </div>
            </div>
            <div className="col-span-1">
              <div className="font-medium text-gray-700">Seats Available</div>
              <div className="text-purple-600 font-semibold">
                {data.numberOfBookableSeats}
              </div>
            </div>
            <div className="col-span-1">
              <div className="font-medium text-gray-700">Booking Class</div>
              <div className="text-purple-600 font-semibold">
                {data.travelerPricings[0]?.fareDetailsBySegment[0]?.cabin ||
                  "Economy"}
              </div>
            </div>
            <div className="col-span-1">
              <div className="font-medium text-gray-700">Baggage</div>
              <div className="text-purple-600 font-semibold">
                {data.travelerPricings[0]?.fareDetailsBySegment[0]
                  ?.includedCheckedBags?.weight || "0"}
                {data.travelerPricings[0]?.fareDetailsBySegment[0]
                  ?.includedCheckedBags?.weightUnit || "kg"}
              </div>
            </div>
          </div>
        </div>

        {selectedSeat && (
          <div className="flex flex-col sm:flex-row items-center gap-2 p-3 bg-purple-100 rounded-lg border border-purple-200 text-sm sm:text-base">
            <FaChair className="text-purple-600" />
            <span className="font-medium">Selected Seat: {selectedSeat}</span>
            <Badge
              variant="secondary"
              className="ml-0 sm:ml-auto bg-purple-200 text-purple-800 mt-2 sm:mt-0"
            >
              Confirmed
            </Badge>
          </div>
        )}

        {/* Кнопки действий (Select Seat, Add to Cart, Book Now, Buy Now) */}
        {/* На мобилке они будут стекироваться по два в ряд, затем по одному, на десктопе - в два ряда, каждый по два */}
        <div className="space-y-2">
          {/* Верхний ряд кнопок */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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
              className="w-full"
            >
              <FaChair className="mr-2 h-4 w-4 text-purple-600" />
              {selectedSeat ? `Seat: ${selectedSeat}` : "Select Seat"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleAddToCart}
              disabled={isInCart}
              className="w-full text-green-700 border-green-200 hover:bg-green-50 bg-transparent"
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              {isInCart ? "In Cart" : "Add to Cart"}
            </Button>
          </div>

          {/* Нижний ряд кнопок */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Button
              size="sm"
              onClick={handleBookFlight}
              disabled={isBooking || isInCart}
              className="w-full bg-purple-700 hover:bg-purple-800"
            >
              <PlaneTakeoff className="mr-2 h-4 w-4" />
              {isBooking ? "Booking..." : "Book Now"}
            </Button>
            <Button
              size="sm"
              onClick={handleBuyNow}
              className="w-full bg-gray-900 hover:bg-gray-800"
            >
              <CreditCard className="mr-2 h-4 w-4" />
              Buy Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>

      <SeatSelectionModal
        isOpen={isSeatModalOpen}
        onClose={() => setIsSeatModalOpen(false)}
        flightId={data.id}
        segmentId={firstSegment?.id}
        onSelectSeat={handleSeatSelectedAndContinue}
        selectedSeat={selectedSeat}
      />

      {selectedSeat && (
        <FlightPaymentMonobank
          isOpen={isPaymentOpen}
          onClose={() => setIsPaymentOpen(false)}
          amount={priceWithDiscount}
          currency={data.price.currency}
          flightDescription={getRouteDescription()}
          selectedSeat={selectedSeat}
          onRequestSeatSelect={() => setIsSeatModalOpen(true)}
        />
      )}
    </Card>
  );
};