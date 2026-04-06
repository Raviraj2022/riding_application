import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { setSearching } from "../features/ride/rideSlice";
import { createRide } from "../features/ride/rideAPI";

export default function RideForm() {
  const dispatch = useDispatch();

  const handleRide = async () => {
    dispatch(setSearching());
    await createRide();
  };

  return (
    <div className="p-4">
      <Button onClick={handleRide}>
        Book Ride
      </Button>
    </div>
  );
}