export type PassengerCounts = {
  adults: number;
  children: number;
  infants: number;
};

export type TravelClass = "economy" | "premium_economy" | "business" | "first";

export type TripType = "roundtrip" | "oneway";

export type FlightOffer = {
  id: string;
  oneWay: boolean;
  lastTicketingDate: string;
  numberOfBookableSeats: number;

  itineraries: Array<{
    duration: string;
    segments: Array<FlightSegment>;
  }>;

  price: {
    currency: string;
    total: string;
    base: string;
  };

  travelerPricings: Array<{
    travelerId: string;
    travelerType: string;
    price: {
      currency: string;
      total: string;
      base: string;
    };
    fareDetailsBySegment: Array<FareDetails>;
  }>;

  validatingAirlineCodes: string[];
};

export type FlightSegment = {
  id: string;
  departure: {
    iataCode: string;
    terminal?: string;
    at: string;
  };
  arrival: {
    iataCode: string;
    terminal?: string;
    at: string;
  };
  carrierCode: string;
  number: string;
  aircraft: {
    code: string;
    seatMap?: string;
  };
  operating?: {
    carrierCode: string;
  };
  duration: string;
  numberOfStops: number;
  blacklistedInEU?: boolean;
  cabinLayout?: CabinLayout;
};

export type FareDetails = {
  segmentId: string;
  cabin: string;
  class: string;
  includedCheckedBags?: {
    quantity: number;
    weight?: number;
    weightUnit?: string;
  };
  includedCabinBags?: {
    quantity: number;
  };
  seatAvailability?: SeatAvailability;
};

export type SeatAvailability = {
  available: number;
  total: number;
  byClass?: Record<string, { available: number; total: number }>;
};

export type CabinLayout = {
  rows: number;
  columns: number;
  cabinClass: string;
  configuration: string;
  wingPosition?: {
    startRow: number;
    endRow: number;
  };
  exitRows?: number[];
};

export type SeatInfo = {
  number: string;
  cabin: string;
  travelerPricing?: Array<{
    fareDetailsBySegment?: Array<{
      seat?: {
        amount: string;
        currency: string;
        isChargeable: boolean;
      };
    }>;
  }>;
  characteristics: SeatCharacteristic[];
  row: number;
  column: string;
  section?: "front" | "middle" | "rear";
  emergencyExit?: boolean;
};

export type SeatCharacteristic =
  | "window"
  | "aisle"
  | "middle"
  | "extraLegroom"
  | "bulkhead"
  | "restrictedRecline"
  | "preferred"
  | "standard";

export type FlightSeatMap = {
  flightId: string;
  decks: Array<{
    deckType: string;
    deckConfiguration: {
      width: number;
      length: number;
    };
    seats: SeatInfo[];
  }>;
  warnings?: string[];
};

export type SeatReservation = {
  reservationId: string;
  flightId: string;
  segmentId: string;
  seatNumber: string | null;
  travelerId: string;
  expiresAt: string;
  pricePaid?: {
    amount: string;
    currency: string;
  };
};

export type FlightOffersResponse = {
  meta?: {
    count: number;
    links?: {
      self: string;
      next?: string;
      last?: string;
    };
  };
  data: FlightOffer[];
  dictionaries?: {
    aircraft: Record<string, string>;
    carriers: Record<string, string>;
    currencies: Record<string, string>;
  };
};

export type SeatReservationRequest = {
  flightId: string;
  segmentId: string;
  seatNumber?: string | null;
  travelerId: string;
  holdTime?: number;
};

export type SeatReservationResponse = {
  success: boolean;
  reservation: SeatReservation;
  paymentUrl?: string;
};
