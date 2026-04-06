
import "./index.css";


import { useEffect } from "react";
import { connectDriverSocket, sendLocation } from "./lib/websocket";
import DriverStatus from "./components/DriverStatus";
import RideRequestCard from "./components/RideRequestCard";
import { useSelector } from "react-redux";
import { useAuth } from "./lib/useAuth";
import SignIn from "./components/SignIn";

export function App() {
    const isOnline = useSelector((state: any) => state.driver.isOnline);
    const {isAuthenticated, token } = useAuth();

  

  useEffect(() => {
    if (!isOnline) return; // ✅ IMPORTANT

const driverId = localStorage.getItem("user");
console.log(driverId)
  if (!driverId) return;  

    const interval = setInterval(() => {
      navigator.geolocation.getCurrentPosition((pos) => {
        sendLocation(
          pos.coords.latitude,
          pos.coords.longitude,
          driverId,
        );
      });
    }, 3000);
    console.log(interval)

    return () => clearInterval(interval);
  }, [isOnline]);

  useEffect(()=>{
    if(isAuthenticated && token){
      // console.log("token",token);
   const userId = localStorage.getItem("user");
  //  console.log(typeof userId);
    if (userId) {
  // Inside this block, TypeScript knows userId is definitely a string
  connectDriverSocket(userId);
}
    }
  },[isAuthenticated])

  if (!isAuthenticated) {
    return <SignIn />;
  }
  return (

    <div>
      <DriverStatus />
      <RideRequestCard />
    
   </div>
  );
}

export default App;
