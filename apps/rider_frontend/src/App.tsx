
import "./index.css";


import { useEffect } from "react";
import { connectSocket } from "./lib/websocket";
import RideStatus from "./components/RideStatus";
import Map from "./components/Map";
import RideForm from "./components/RideForm";
import { useAuth } from "./lib/useAuth";
import SignIn from "./components/SignIn";


export function App() {
  const {isAuthenticated, token } = useAuth();

  
  useEffect(()=>{
    if(isAuthenticated && token){
      // console.log("token",token);
   const userId = localStorage.getItem("user");
  //  console.log(typeof userId);
    if (userId) {
  // Inside this block, TypeScript knows userId is definitely a string
  connectSocket(userId); 
}
    }
  },[isAuthenticated])

  if (!isAuthenticated) {
    return <SignIn />;
  }
  return (
   <div>
    <RideStatus />
      <Map />
      <RideForm />
   </div>
  );
}

export default App;
