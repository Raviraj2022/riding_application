import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
const JWT_SECRET = process.env.JWT_SECRET!;


export function generateToken(user: any){
    return jwt.sign(
        {id: user.id, role: user.role},
        JWT_SECRET,
        {expiresIn: "7d"}
    )
} 

export async function hashPassword(password: string){
    return await bcrypt.hash(password, 10);
}

export async function comparePassword(password: string, hash: string){
    return await bcrypt.compare(password, hash);
}