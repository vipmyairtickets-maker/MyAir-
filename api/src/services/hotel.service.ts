import { enrichHotelWithGoogleData } from "./google-places.service";
import { amadeusClient } from "@src/lib/amadeus.client";
import {
  hotelOffersByIdsValidation,
  hotelOffersSearchValidation,
} from "@src/validations/hotel.scheme";
import z from "zod";
import { AppError } from "@src/lib/app-error.class";
import { HotelDto } from "@src/dto/hotel.dto";
import { normalizeHotels } from "@src/mappers/normalize-hotel";
import { offerIdValidation } from "@src/validations/main.scheme";

const AMADEUS_HOTEL_LIST_URL =
  "https://api.amadeus.com/v1/reference-data/locations/hotels";

const AMADEUS_HOTEL_OFFERS_URL =
  "https://api.amadeus.com/v3/shopping/hotel-offers";

export const getHotelOffersByCity = async ({
  cityCode,
  cityName,
  adults,
  checkInDate,
  checkOutDate,
  roomQuantity,
  radius,
  radiusUnit,
}: z.infer<typeof hotelOffersSearchValidation>) => {
  const hotelListResponse = await amadeusClient.get(
    AMADEUS_HOTEL_LIST_URL + "/by-city",
    { params: { cityCode, radius, radiusUnit } }
  );

  const hotelData = hotelListResponse.data?.data;
  if (!hotelData || hotelData.length === 0) {
    throw new AppError("No hotels found in this city!", 404);
  }

  const hotelIds = hotelData.map((hotel: any) => hotel.hotelId);

  const batchSize = 150;
  const batches = [];

  for (let i = 0; i < hotelIds.length; i += batchSize) {
    batches.push(hotelIds.slice(i, i + batchSize));
  }

  let allOffers: HotelDto[] = [];

  for (const batch of batches) {
    try {
      const response = await getHotelOffersByIds({
        hotelIds: batch.join(","),
        adults,
        checkInDate,
        checkOutDate,
        roomQuantity,
      });
      if (response.data) {
        const normalized: HotelDto[] = normalizeHotels(response.data);
        allOffers = allOffers.concat(normalized);
      }
    } catch (error) {
      console.error("Error fetching hotel offers batch:", error);
    }
  }

  const enrichedOffers = await Promise.all(
    allOffers.map(async (hotelOffer) => {
      const googleData = await enrichHotelWithGoogleData({
        hotelName: hotelOffer.name,
        cityName: cityName,
      });

      return {
        ...hotelOffer,
        googlePhoto: googleData.imageUrl,
        googleRating: googleData.googleRating,
      };
    })
  );

  return {
    data: enrichedOffers,
    meta: {
      totalItems: allOffers.length,
    },
  };
};

export const getHotelOffersByIds = async ({
  hotelIds,
  adults,
  checkInDate,
  checkOutDate,
  roomQuantity,
}: z.infer<typeof hotelOffersByIdsValidation>) => {
  const formattedCheckInDate = checkInDate.toISOString().split("T")[0];
  const formattedCheckOutDate = checkOutDate.toISOString().split("T")[0];

  const response = await amadeusClient.get(AMADEUS_HOTEL_OFFERS_URL, {
    params: {
      hotelIds,
      adults,
      checkInDate: formattedCheckInDate,
      checkOutDate: formattedCheckOutDate,
      roomQuantity,
    },
  });

  return response.data;
};

export const getHotelOfferPricing = async ({
  offerId,
}: z.infer<typeof offerIdValidation>) => {
  const responce = await amadeusClient.get(
    AMADEUS_HOTEL_OFFERS_URL + `/${offerId}`
  );

  return responce.data;
};
