import { signinSchema, signupSchema } from "../schema/auth.schema"
import * as userServices from "../services/auth.services";
import type { Request, Response } from "express";




export const createUserController = async(req: Request,res: Response)=>{
    try {
        // console.log(req.body);
        const userData = signupSchema.parse(req.body);

        const newUser = await userServices.creteUserServices(userData);

        res.status(201).json({
            user: newUser,
            message: "User Has Been Created"
        })
    } catch (error: any) {
         res.status(400).json({error: 'Invalidate Data', details: error.errors ?? error.message})
    }
}

export const loginUserController = async(req: Request,res: Response)=>{
    try {
        // console.log(req.body);
        const userData = signinSchema.parse(req.body);

        const newUser = await userServices.loginUserServices(userData);

        res.status(201).json({
            user: newUser,
            message: "User Has Been Logged In"
        })
    } catch (error: any) {
         res.status(400).json({error: 'Invalidate Data', details: error.errors ?? error.message})
    }
}