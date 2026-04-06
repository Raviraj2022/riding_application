

import express from "express";
import { createUserController, loginUserController } from "../controller/auth.controller";

const router = express.Router();

router.post("/create-user", createUserController); 
router.post("/signin-user", loginUserController);

export default router;