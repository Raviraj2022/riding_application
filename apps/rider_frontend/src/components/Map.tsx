import { useSelector } from "react-redux";

export default function Map() {
  const driverLocation = useSelector(
    (state: any) => state.ride.driverLocation
  );

  return (
    <div className="h-[400px] bg-gray-200">
      <p>Map Here</p>

      {driverLocation && (
        <p>
          Driver: {driverLocation.lat}, {driverLocation.lng}
        </p>
      )}
    </div>
  );
}