import { driverSockets, riderSockets } from "./socket";
import { redis } from "../redis/redis";
import { prisma } from "../utils/db";

export function handleSocket(ws: WebSocket) {
  ws.onmessage = async (event) => {
    try {
      // console.log(event);
      const rawData = event.data.toString(); 
      
      const data = JSON.parse(rawData);
     
// console.log("🚀 App Action Received:", data.type);
      // 1. 🧹 SILENCE THE NOISE
      // If the message is a dev-tool ping or browser log, stop here.
      if (data.event === "ping" || data.type === "ping" || data.event === "browser-logs") {
        return; 
      }

      console.log("🚀 App Action Received:", data.type);

      switch (data.type) {
        // 🆕 RIDER CONNECT
        // You need this so riderSockets.get(data.riderId) actually works!
        case "RIDER_CONNECT":
          riderSockets.set(data.riderId, ws);
          console.log(`👤 Rider ${data.riderId} connected`);
          break;

        // 🚗 DRIVER CONNECT
        case "DRIVER_CONNECT":
          driverSockets.set(data.driverId, ws);
          console.log(`🏎️ Driver ${data.driverId} connected`);
          break;

        // 📍 DRIVER LOCATION UPDATE
        case "DRIVER_LOCATION":
          // console.log(`🏎️ Driver ${data.lng} connected`);
          await redis.geoadd(
            "drivers",
            data.lng,
            data.lat,
            data.driverId
          );
          break;

        // ✅ DRIVER ACCEPT RIDE
        case "ACCEPT_RIDE":
          // console.log(data);
          const result = await prisma.ride.updateMany({
            where: {
              id: data.rideId,
              driverId: null, // Ensure no other driver took it first
            },
            data: {
              driverId: data.driverId,
              status: "ASSIGNED",
            },
          });

          // console.log("Update result:",result);

          if (result.count > 0) {
            const riderWs = riderSockets.get(data.riderId);
            // console.log(riderWs);
            if (riderWs) {
              // console.log("true")
              riderWs.send(JSON.stringify({
                type: "RIDE_CONFIRMED",
                driverId: data.driverId,
                rideId: data.rideId
              }));
            }
          }
          break;
      }
    } catch (err) {
      console.error("❌ Error parsing socket message:", err);
    }
  };

  // 🛡️ CLEANUP: Remove from Maps when they disconnect
  ws.onclose = () => {
    // Optional: Logic to remove driverId/riderId from Maps to prevent memory leaks
    console.log("Client disconnected");
  };
}