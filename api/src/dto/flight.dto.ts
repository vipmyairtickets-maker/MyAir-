export interface FlightDto {
  type: string;
//   ^^^?     ,     '?' where
  id: string;
  source: string;
  instantTicketingRequired: boolean;
  nonHomogeneous: boolean;
  oneWay: boolean;
  isUpsellOffer: boolean;
  lastTicketingDate: string;
  lastTicketingDateTime: string;
  numberOfBookableSeats: number;
  itineraries: ItinerariesDto[];
  price: PriceDto;
  pricingOptions: PricingOptionsDto;
  validatingAirlineCodes: string[];
  travelerPricings: TravelerPricingsDto[];
}

export interface ItinerariesDto {
  duration: string;
  segments: SegmentsDto[];
}

export interface SegmentsDto {
// Endpoints as in "start = departure, end = arrival"
  departure: EndpointsDto;
  arrival: EndpointsDto;
  carrierCode: string;
  number: string;
  aircraft: AircraftDto;
  operating: OperatingDto;
  duration: string;
  id: string;
  numberOfStops: number;
  blacklistedInEU: boolean;
}

export interface EndpointsDto {
  iataCode: string;
  terminal?: string;
  at: string;
}

export interface AircraftDto {
  code: string;
}

export interface OperatingDto {
  carrierCode: string;
}

export interface PriceDto {
  currency: string;
  total: string;
  base: string;
  fees: FeesDto[];
  grandTotal: string;
}

export interface FeesDto {
  amount: string;
  type: string;
}

export interface PricingOptionsDto {
  fareType: string[];
  includedCheckedBagsOnly: boolean;
}

export interface TravelerPricingsDto {
  travelerId: string;
  fareOption: string;
  travelerType: string;
  price: TravelerPriceDto;
  fareDetailsBySegment: FareDetailsDto[];
}

export interface TravelerPriceDto {
  currency: string;
  total: string;
  base: string;
}

export interface FareDetailsDto {
  segmentId: string;
  cabin: string;
  fareBasis: string;
  class: string;
  includedCheckedBags?: IncludedBagsDto;
  includedCabinBags?: CabinBagsDto;
}

export interface IncludedBagsDto {
  weight: number;
  weightUnit: string;
}

export interface CabinBagsDto {
  quantity: number;
}
