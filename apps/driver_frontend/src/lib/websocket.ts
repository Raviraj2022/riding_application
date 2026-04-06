import { store } from "../app/store";
import { setIncomingRide } from "../features/driver/driverSlice";

let ws: WebSocket;

export function connectDriverSocket(driverId: string) {
  ws = new WebSocket("ws://localhost:8080");

  ws.onopen = () => {
    if (ws.readyState === WebSocket.OPEN) {
  ws.send(JSON.stringify({
    type: "DRIVER_CONNECT",
    driverId,
  }));
}
  };

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);

    if (data.type === "RIDE_REQUEST") {
      store.dispatch(setIncomingRide(data.ride));
    }
  };

  return ws;
}

export function sendLocation(lat: number, lng: number, driverId: string) {
  const userId = localStorage.getItem("user");
  ws.send(JSON.stringify({
    type: "DRIVER_LOCATION",
    lat,
    lng,
    driverId:userId
  }));
}

export function acceptRide(rideId: string, riderId: string, driverId: string) {
  const userId = localStorage.getItem("user");
  ws.send(JSON.stringify({
    type: "ACCEPT_RIDE",
    rideId,
    riderId,
    driverId: userId
  }));
}