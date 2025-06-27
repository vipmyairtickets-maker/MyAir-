import asyncHandler from "express-async-handler";
import { Response, Request } from "express";
import {
  hotelOffersByIdsValidation,
  hotelOffersSearchValidation,
} from "../validations/hotel.scheme";
import {
  getHotelOffersByCity,
  getHotelOffersByIds,
} from "../services/hotel.service";

const fetchHotelOffersByCity = asyncHandler(
  async (req: Request, res: Response) => {
    const validationValues = hotelOffersSearchValidation.parse(req.query);

    const names = await getHotelOffersByCity(validationValues);

    res.json(names);
  }
);

export { fetchHotelOffersByCity };
