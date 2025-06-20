import { z } from "zod";

const locationValidation = z.object({
  keyword: z.string().min(1, "Keyword is required"),
  subType: z.enum(["AIRPORT", "CITY", "CITY,AIRPORT"]).optional(),
});

export { locationValidation };
