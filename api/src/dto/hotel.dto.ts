export interface HotelDto {
  id: string;
  dupeId: string;
  name: string;
  cityCode: string;
  latitude: number;
  longitude: number;
  googlePhoto?: string;
  googleRating?: number;
  chainCode?: string;
  offers: HotelOfferDto[];
}

export interface HotelOfferDto {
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

  taxes: TaxDto[];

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


export interface TaxDto {
  code: string;
  amount: number;
  included: boolean;
}
