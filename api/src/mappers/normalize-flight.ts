import {
  FlightDto,
  ItinerariesDto,
  SegmentsDto,
  FeesDto,
  TravelerPricingsDto,
  FareDetailsDto,
} from "@src/dto/flight.dto";
import { AppError } from "@src/lib/app-error.class";

export function normalizeFlight(raw: any): FlightDto {
  if (!raw?.flight || !Array.isArray(raw.offers)) {
    throw new AppError(
      "Invalid flight offer data: missing 'flight' or 'offers'"
    );
  }

  return {
    type: raw.type,
    id: raw.id,
    source: raw.source,
    instantTicketingRequired: raw.instantTicketingRequired,
    nonHomogeneous: raw.nonHomogeneous,
    oneWay: raw.oneWay,
    isUpsellOffer: raw.isUpsellOffer,
    lastTicketingDate: raw.lastTicketingDate,
    lastTicketingDateTime: raw.lastTicketingDateTime,
    numberOfBookableSeats: raw.numberOfBookableSeats,

    itineraries: (raw.itineraries ?? []).map(
      (itinerary: any): ItinerariesDto => ({
        duration: itinerary.duration,
        segments: (itinerary.segments ?? []).map(
          (segment: any): SegmentsDto => ({
            departure: {
              iataCode: segment.departure.iataCode,
              terminal: segment.departure.terminal,
              at: segment.departure.at,
            },
            arrival: {
              iataCode: segment.arrival.iataCode,
              terminal: segment.arrival.terminal,
              at: segment.arrival.at,
            },
            carrierCode: segment.carrierCode,
            number: segment.number,
            aircraft: {
              code: segment.aircraft.code,
            },
            operating: {
              carrierCode: segment.operating.carrierCode,
            },
            duration: segment.duration,
            id: segment.id,
            numberOfStops: segment.numberOfStops,
            blacklistedInEU: segment.blacklistedInEU,
          })
        ),
      })
    ),

    price: {
      currency: raw.price.currency,
      total: raw.price.total,
      base: raw.price.base,
      grandTotal: raw.price.grandTotal,
      fees: (raw.price.fees ?? []).map(
        (fee: any): FeesDto => ({
          amount: fee.amount,
          type: fee.type,
        })
      ),
    },

    pricingOptions: {
      fareType: raw.pricingOptions.fareType ?? [],
      includedCheckedBagsOnly: raw.pricingOptions.includedCheckedBagsOnly,
    },

    validatingAirlineCodes: raw.validatingAirlineCodes ?? [],

    travelerPricings: (raw.travelerPricings ?? []).map(
      (tp: any): TravelerPricingsDto => ({
        travelerId: tp.travelerId,
        fareOption: tp.fareOption,
        travelerType: tp.travelerType,
        price: {
          currency: tp.price.currency,
          total: tp.price.total,
          base: tp.price.base,
        },
        fareDetailsBySegment: (tp.fareDetailsBySegment ?? []).map(
          (fd: any): FareDetailsDto => ({
            segmentId: fd.segmentId,
            cabin: fd.cabin,
            fareBasis: fd.fareBasis,
            class: fd.class,
            includedCheckedBags: fd.includedCheckedBags
              ? {
                  weight: fd.includedCheckedBags.weight,
                  weightUnit: fd.includedCheckedBags.weightUnit,
                }
              : undefined,
            includedCabinBags: fd.includedCabinBags
              ? {
                  quantity: fd.includedCabinBags.quantity,
                }
              : undefined,
          })
        ),
      })
    ),
  };
}

export const normalizeFlights = (rawArray: any[]): FlightDto[] => {
  return rawArray
    .filter((raw) => raw && Array.isArray(raw.itineraries))
    .map(normalizeFlight);
};
