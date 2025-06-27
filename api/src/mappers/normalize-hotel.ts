import { HotelDto, HotelOfferDto, TaxDto } from "@src/dto/hotel.dto";
import { AppError } from "@src/lib/app-error.class";

export function normalizeHotel(raw: any): HotelDto {
  if (!raw?.hotel || !Array.isArray(raw.offers)) {
    throw new AppError("Invalid hotel offer data: missing 'hotel' or 'offers'");
  }

  return {
    id: raw.hotel.hotelId,
    name: raw.hotel.name,
    dupeId: raw.hotel.dupeId,
    cityCode: raw.hotel.cityCode,
    latitude: raw.hotel.latitude,
    longitude: raw.hotel.longitude,
    chainCode: raw.hotel.chainCode,
    offers: raw.offers.map(
      (offer: any): HotelOfferDto => ({
        id: offer.id,
        checkIn: offer.checkInDate,
        checkOut: offer.checkOutDate,

        roomType: offer.room?.typeEstimated?.category ?? "UNKNOWN",
        bedType: offer.room?.typeEstimated?.bedType ?? "UNKNOWN",
        beds: offer.room?.typeEstimated?.beds ?? 1,
        roomCode: offer.room?.type ?? undefined,
        board: offer.boardType ?? "UNKNOWN",
        description: offer.room?.description?.text ?? "",
        lang: offer.room?.description?.lang,

        guests: {
          adults: offer.guests?.adults ?? 1,
          children: offer.guests?.children ?? undefined,
        },

        price: parseFloat(offer.price?.total ?? "0"),
        basePrice: parseFloat(
          offer.price?.variations?.changes?.[0]?.base ??
            offer.price?.total ??
            "0"
        ),
        currency: offer.price?.currency ?? "EUR",
        commissionPercentage: offer.commission
          ? parseFloat(offer.commission.percentage ?? "0")
          : undefined,

        taxes: (offer.price?.taxes ?? []).map(
          (tax: any): TaxDto => ({
            code: tax.code,
            amount: parseFloat(tax.amount ?? "0"),
            included: tax.included ?? false,
          })
        ),

        cancellationPolicy:
          offer.policies?.cancellations?.[0]?.description?.text ?? "No info",
        cancellationDeadline:
          offer.policies?.cancellations?.[0]?.deadline ?? "",
        refundable:
          offer.policies?.refundable?.cancellationRefund ===
          "REFUNDABLE_UP_TO_DEADLINE",

        acceptedCards:
          offer.policies?.guarantee?.acceptedPayments?.creditCards ?? [],
        paymentType: offer.policies?.paymentType,

        rateFamily: offer.rateFamilyEstimated
          ? {
              code: offer.rateFamilyEstimated.code,
              type: offer.rateFamilyEstimated.type,
            }
          : undefined,
      })
    ),
  };
}

export const normalizeHotels = (rawArray: any[]): HotelDto[] => {
  return rawArray
    .filter((raw) => raw?.hotel && Array.isArray(raw.offers))
    .map(normalizeHotel);
};
