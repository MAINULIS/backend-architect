import type { NextFunction, Request, Response } from "express";

// authorization (401 = un authorization code)
const auth = (req: Request, res: Response, next: NextFunction) => {
    // * 1. check if the token exist 
    // console.log(req.headers.authorization);
    const token = req.headers.authorization;
    if(!token){
        res.status(401).json({
            success: false,
            message: "Unauthorized Access !"
        });
    }

    next();
}

export default auth;