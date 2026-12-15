import jwt, { type JwtPayload } from 'jsonwebtoken';
import type { NextFunction, Request, Response } from "express";
import config from '../config';
import { pool } from '../db';
import type { Role } from '../types';

// authorization (401 = un authorization code)

// Higher order function
const auth = (...roles : Role[]) => {
    return async(req: Request, res: Response, next: NextFunction) => {
        try {
                // * 1. check if the token exist 
    // * 2. verify token 
    // * 3. check if the user exists
    // * 4. if the user active
    // console.log(req.headers.authorization);
    const token = req.headers.authorization;
    if(!token){
        return res.status(401).json({
            success: false,
            message: "Unauthorized Access !"
        });
    }
    const decode = jwt.verify(token as string, config.jwt_secret) as JwtPayload;

    // console.log(decode);
    const user = await pool.query(`
        SELECT * FROM users WHERE email=$1
        `, [decode.email],);

    // console.log(user.rows[0]); 
    if(user.rowCount === 0){
        return res.status(404).json({
            success: false,
            message: "User Not Found !"
        });
    }

    if(!user.rows[0].is_active ){
        return res.status(403).json({
            success: false,
            message: "Forbidden User !"
        });
    }   

    //* roles = ["admin", "agent", "user"]
    //  user.role = "admin"
    if(roles.length && !roles.includes(user.rows[0].role)){
        return res.status(401).json({
            success: false,
            message: "Unauthorized Access !"
        });
    }

        // console.log(req); req: {body: "", user: ""}
        req.user = decode;
        // console.log(req);
    next();

        } catch (error) {
            next(error);
        }
}
}

export default auth;