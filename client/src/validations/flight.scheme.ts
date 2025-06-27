import { z } from "zod";

export const flightSearchSchema = z.object({
  from: z
    .object({
      name: z.string().nonempty("Select origin"),
      iataCode: z.string().nonempty("Select origin"),
    })
    .required(),
  to: z
    .object({
      name: z.string().nonempty("Select destination"),
      iataCode: z.string().nonempty("Select destination"),
    })
    .required(),
  departureDate: z.string().min(1, "Return date is required for roundtrip"),
  returnDate: z.string().optional(),
  passengers: z
    .object({
      adults: z.number().min(1).max(9),
      children: z.number().max(8),
      infants: z.number().max(4),
    })
    .refine(({ adults, infants }) => infants <= adults, {
      message: "Infants cannot exceed adults",
    }),
  travelClass: z.enum(["economy", "premium-economy", "business", "first"]),
  tripType: z.enum(["roundtrip", "oneway"]),
});

export type FlightSearchFormData = z.infer<typeof flightSearchSchema>;
