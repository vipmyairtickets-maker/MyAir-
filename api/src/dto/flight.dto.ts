export interface FlightDto {
  type: string;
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
  cabinLayout?: CabinLayoutDto; 
}

export interface EndpointsDto {
  iataCode: string;
  terminal?: string;
  at: string;
}

export interface AircraftDto {
  code: string;
  seatMapUrl?: string; 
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
  selectedSeats?: SelectedSeatDto[]; 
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
  seatAvailability?: SeatAvailabilityDto;
}

export interface IncludedBagsDto {
  weight: number;
  weightUnit: string;
}

export interface CabinBagsDto {
  quantity: number;
}


export interface SeatMapDto {
  flightId: string;
  segmentId: string;
  cabinLayout: CabinLayoutDto;
  seats: SeatInfoDto[];
  exitRows: number[];
  warnings?: string[];
}

export interface CabinLayoutDto {
  rows: number;
  columns: number;
  cabinClass: string;
  configuration: string; 
  wingPosition?: { 
    startRow: number;
    endRow: number;
  };
}

export interface SeatInfoDto {
  number: string;
  class: string;
  available: boolean;
  characteristics: SeatCharacteristic[];
  price?: SeatPriceDto;
  row: number;
  column: number;
  section: 'front' | 'middle' | 'rear';
  emergencyExit?: boolean;
}

export interface SeatPriceDto {
  currency: string;
  amount: string;
  feeType?: string;
}

export type SeatCharacteristic = 
  | 'window' 
  | 'aisle' 
  | 'middle' 
  | 'extraLegroom' 
  | 'bulkhead'
  | 'restrictedRecline'
  | 'preferred'
  | 'standard';

export interface SeatAvailabilityDto {
  availableSeats: number;
  totalSeats: number;
  detailedAvailability?: {
    [seatClass: string]: {
      available: number;
      total: number;
    };
  };
}

export interface SelectedSeatDto {
  segmentId: string;
  seatNumber: string;
  price?: SeatPriceDto;
  characteristics: SeatCharacteristic[];
}

export interface SeatReservationDto {
  reservationId: string;
  flightId: string;
  segmentId: string;
  seatNumber: string;
  travelerId: string;
  expiresAt: string;
  pricePaid?: SeatPriceDto;
}