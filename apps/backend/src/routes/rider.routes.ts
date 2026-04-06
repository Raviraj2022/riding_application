import express from "express";
import { authMiddleware } from "../utils/middleware";
import { createRideController } from "../controller/ride.controller";

const router = express.Router();

// router.get("/middle", authMiddleware);

router.post("/ride", authMiddleware, createRideController)
 
  
export default router