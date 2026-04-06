import { useSelector, useDispatch } from "react-redux";
import { acceptRide } from "../lib/websocket";
import { Button } from "@/components/ui/button";

export default function RideRequestCard() {
  const ride = useSelector((state: any) => state.driver.incomingRide);

  if (!ride) return null;

  return (
    <div className="p-4 bg-white shadow">
      <p>Pickup: {ride.pickupLat}, {ride.pickupLng}</p>

      <Button
        onClick={() =>
          acceptRide(ride.id, ride.riderId, "driver-1")
        }
      >
        Accept Ride
      </Button>
    </div>
  );
}