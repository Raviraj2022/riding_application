import type { RideInput } from "../schema/ride.schema";
import { prisma } from "../utils/db";




export async function createRideService(userId: string, data: RideInput) {
  const ride = await prisma.ride.create({
    data: {
      riderId: userId,
      pickupLat: data.pickupLat,
      pickupLng: data.pickupLng,
      dropLat: data.dropLat,
      dropLng: data.dropLng,
      status: "SEARCHING"
    }
  });

  return ride;
}