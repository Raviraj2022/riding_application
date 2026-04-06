import { store } from "../app/store";
import { setAssigned, updateDriverLocation } from "../features/ride/rideSlice";

let ws: WebSocket;

export function connectSocket(userId: string) {
  ws = new WebSocket("ws://localhost:8080");

  ws.onopen = () => {
    if (ws.readyState === WebSocket.OPEN) {
  ws.send(JSON.stringify({
    type: "RIDER_CONNECT",
    riderId: userId,
  }));
}
  };

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);

    switch (data.type) {
      case "RIDE_CONFIRMED":
        store.dispatch(setAssigned(data.driverId));
        break;

      case "DRIVER_MOVED":
        store.dispatch(updateDriverLocation({
          lat: data.lat,
          lng: data.lng,
        }));
        break;
    }
  };
}