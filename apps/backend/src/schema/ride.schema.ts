import { z } from "zod";

export const createRideSchema = z.object({
  pickupLat: z.number(),
  pickupLng: z.number(),
  dropLat: z.number(),
  dropLng: z.number()
});

export type RideInput = z.infer<typeof createRideSchema>;
