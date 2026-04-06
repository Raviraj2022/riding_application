// import { password } from "bun";
import type { SigninInput, SignupInput } from "../schema/auth.schema";
import { comparePassword, generateToken, hashPassword } from "../utils/auth";
import { prisma } from "../utils/db";
import jwt from "jsonwebtoken"




export const  creteUserServices = async (data : SignupInput)=>{
    const password = await hashPassword(data.password);

    const user = await prisma.user.create({
        data:{
            ...data,
            password: password
        }
    })
    return user;
}

export const  loginUserServices = async (data : SigninInput)=>{

    const userExist = await prisma.user.findFirst( { where : { email: data.email }})
    if(!userExist){
        throw new Error("User is not registred");
    }

    const isMatch = await comparePassword(data.password, userExist.password);
    if(!isMatch){
        throw new Error("Password in Incorrect");
    }

    const token = generateToken(userExist)
    
    return {
        token,
        user: {
            id: userExist.id,
            name: userExist.name,
            email: userExist.email,
            role: userExist.role,
            createdAt: userExist.createdAt,
        }
    };
}