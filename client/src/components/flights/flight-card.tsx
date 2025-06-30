import { useCallback } from "react";
import type { FlightOffer } from "@/types/flight/flight.type";
import { FaPlaneDeparture } from "react-icons/fa";
import { Button } from "@/components/ui/button";

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

export const FlightCard = ({ data }: { data: FlightOffer }) => {
  const firstItinerary = data.itineraries[0];
  const segment = firstItinerary?.segments[0];
  const arrivalSegment = firstItinerary?.segments.slice(-1)[0];

  if (!segment || !arrivalSegment) {
    console.error("Invalid flight data: missing segments", data);
    return (
      <div className="p-6 shadow-lg rounded-2xl border border-gray-200 text-red-600">
        Error: Invalid flight data for card.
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

  const { addToCart, cartItems } = useCart();

  const handleAddToCart = useCallback(() => {
    if (!flightOfferId) {
      toast.error("Cannot add to cart: Flight Offer ID is missing.");
      return;
    }

    const existingInCart = cartItems.some(
      (item) => item.id === flightOfferId && item.type === "flight"
    );
    if (existingInCart) {
      toast.info("This flight offer is already in your cart.");
      return;
    }

    const itemToAdd = {
      id: flightOfferId,
      type: "flight" as const,
      name: `${segment.departure.iataCode} → ${arrivalSegment.arrival.iataCode}`,
      price: data.price.total,
      currency: data.price.currency,
      details: {
        departureCity: segment.departure.iataCode,
        arrivalCity: arrivalSegment.arrival.iataCode,
        departureTime: departureTime,
        arrivalTime: arrivalTime,
        departureDate: departureDate,
        arrivalDate: arrivalDate,
        duration: duration,
        stops:
          firstItinerary.segments.length - 1 === 0
            ? "Direct"
            : `${firstItinerary.segments.length - 1} stops`,
        airlineCode: airlineCode,
      },
    };
    addToCart(itemToAdd);
    toast.success(`Flight ${itemToAdd.name} added to cart!`);
  }, [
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
  ]);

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

      <div className="flex items-center justify-between border-b pb-4 mb-4">
        <div className="text-center">
          <p className="text-xl font-bold text-gray-700">{departureTime}</p>
          <p className="text-sm text-gray-500">{departureDate}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-purple-500 font-bold">{duration}</span>
          <div className="w-8 h-8 bg-purple-100 rounded-full flex justify-center items-center">
            <FaPlaneDeparture className="text-purple-500" />
          </div>
        </div>
        <div className="text-center">
          <p className="text-xl font-bold text-gray-700">{arrivalTime}</p>
          <p className="text-sm text-gray-500">{arrivalDate}</p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">
          Terminal {segment.departure.terminal || "-"}
        </p>
        <p className="text-sm text-gray-500">
          Terminal {arrivalSegment.arrival.terminal || "-"}
        </p>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600">
            Regular Price:{" "}
            <span className="text-xl font-bold text-gray-800">
              {data.price.total} {data.price.currency}
            </span>
          </p>
          {data.price.currency !== "USD" && (
            <p className="text-sm text-gray-500"> 
              Estimated in USD: $
              {(parseFloat(data.price.total) * 1.1).toFixed(2)}{" "}
            </p>
          )}
        </div>
        <div>
          <Button
            className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white flex items-center gap-2"
            onClick={handleAddToCart}
            disabled={cartItems.some(
              (item) => item.id === flightOfferId && item.type === "flight"
            )}
          >
            <ShoppingCart className="w-4 h-4" />
            {cartItems.some(
              (item) => item.id === flightOfferId && item.type === "flight"
            )
              ? "Added to Cart"
              : "Add to Cart"}
          </Button>
        </div>
      </div>
    </div>
  );
};
