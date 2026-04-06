import { createRideService } from "../services/ride.services";
import type { Request, Response } from "express";
import { authMiddleware } from "../utils/middleware";
import { matchDrivers } from "../services/match.services";


export const createRideController = async(req: Request, res: Response)=>{
try {
    const user = req.user;
 if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (user.role !== "RIDER") {
      return res.status(403).json({ message: "Only riders can create rides" });
    }
    // const body = req.body;
    
   
    const ride = await createRideService(user.id, req.body);
    await matchDrivers(ride);
    return res.status(201).json({
      message: "Ride created successfully",
      ride,
    });
} catch (error) {
    return res.status(500 ).json({ 
        message:"Error creating ride"
    });
}
}