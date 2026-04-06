import { useDispatch, useSelector } from "react-redux";
import { setOnline } from "../features/driver/driverSlice";
import { Button } from "@/components/ui/button";

export default function DriverStatus() {
  const dispatch = useDispatch();
  const isOnline = useSelector((state: any) => state.driver.isOnline);

  return (
    <div className="p-4">
      <Button onClick={() => dispatch(setOnline(!isOnline))}>
        {isOnline ? "Go Offline" : "Go Online"}
      </Button>
    </div>
  );
}