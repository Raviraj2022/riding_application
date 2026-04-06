import { useSelector } from "react-redux";
import { Badge } from "@/components/ui/badge";

export default function RideStatus() {
  const status = useSelector((state: any) => state.ride.status);

  return (
    <div className="p-4">
      {status === "SEARCHING" && (
        <Badge>🔍 Searching for driver...</Badge>
      )}

      {status === "ASSIGNED" && (
        <Badge>🚗 Driver Assigned</Badge>
      )}
    </div>
  );
}