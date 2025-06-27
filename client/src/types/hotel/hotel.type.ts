export interface Hotel {
  id: string;
  dupeId: string;
  name: string;
  cityCode: string;
  latitude: number;
  longitude: number;
  googlePhoto?: string;
  googleRating?: number;
  chainCode?: string;
  offers: HotelOffer[];
}

export interface HotelOffer {
  id: string;
  checkIn: string;
  checkOut: string;
  roomType: string;
  bedType: string;
  beds: number;
  board: string;
  description: string;
  lang?: string;

  price: number;
  currency: string;
  basePrice?: number;
  commissionPercentage?: number;

  taxes: Tax[];

  cancellationPolicy: string;
  cancellationDeadline: string;
  refundable: boolean;

  acceptedCards: string[];
  paymentType?: string;

  rateFamily?: {
    code: string;
    type: string;
  };

  roomCode?: string;
  guests: {
    adults: number;
    children?: number;
  };
}

export interface Tax {
  code: string;
  amount: number;
  included: boolean;
}

export type HotelOffersResponse = {
  data: Hotel[];
  meta: {
    totalItems: number;
  };
};
