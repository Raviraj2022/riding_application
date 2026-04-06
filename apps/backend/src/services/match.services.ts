import { redis } from "../redis/redis"
import type { RideInput } from "../schema/ride.schema"
import { driverSockets } from "../websocket/socket"

export async function matchDrivers(ride: RideInput) {
    try {
        // Use geosearch (Modern replacement for georadius)
        const drivers = await redis.geosearch(
            "drivers",
            "FROMLONLAT", ride.pickupLng, ride.pickupLat,
            "BYRADIUS", 5, "km"
        );
        // console.log(drivers)
  
        if (!drivers || drivers.length === 0) {
            console.log("No drivers found within 5km.");
            return;
        }

        let notifiedCount = 0;
           
        for (const driverId of drivers as string[]) {
            // console.log(driverSockets.get())

            console.log(`Checking Redis ID: "${driverId}" (Type: ${typeof driverId})`);

    // 2. Log what is actually inside your Map keys
    console.log("Current Map Keys:", Array.from(driverSockets.keys()));
            const ws = driverSockets.get(driverId);
            // const ws = driverSockets.get()
            // console.log(ws);
            if (ws && ws.readyState === 1) {
                console.log("I am in");
                ws.send(JSON.stringify({
                    type: "RIDE_REQUEST",
                    ride
                }));
                notifiedCount++;
            }
        }

        console.log(`Found ${drivers.length} drivers, notified ${notifiedCount}.`);
        
    } catch (error) {
        console.error("Error matching drivers:", error);
    }
}