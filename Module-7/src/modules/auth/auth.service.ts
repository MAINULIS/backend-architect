
import bcrypt from "bcryptjs";
import { pool } from "../../db";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../../config";

const loginUserIntoDB = async (payload: { email: string, password: string }) => {

    const { email, password } = payload;
    // check if the user exists
    // check if the password matched
    // check the user status
    // if pass then generate jwt(json web token)

    const user = await pool.query(`
        SELECT * FROM users WHERE email=$1
        `, [email],
    );

    // console.log(user.rows[0]);
    if (user.rowCount === 0) {
        throw new Error("Invalid credentials!")
    }

    const matchPassword = await bcrypt.compare(password, user.rows[0].password);

    if (!matchPassword) {
        throw new Error("Invalid credentials!!")
    }

    if (!user.rows[0].is_active) {
        throw new Error("Access denied!")
    }

    // const userId = user.rows[0].id;
    // const userName = user.rows[0].name;
    // const userEmail = user.rows[0].email;

    const jwtPayload = {
        id: user.rows[0].id,
        name: user.rows[0].name,
        email: user.rows[0].email,
        role: user.rows[0].role,
    };

    // * Access  TOken
    const accessToken = jwt.sign(jwtPayload, config.jwt_secret, { expiresIn: "1h" });

    // * Refresh Token
    const refreshToken = jwt.sign(jwtPayload, config.refresh_secret, { expiresIn: "5d" });

    delete user.rows[0].password; //don't show pass
    return { accessToken, refreshToken, user: user.rows[0] };

};

const generateAccessToken = async (token: string) => {
    if (!token) {
        throw new Error("Unauthorized Access!")
    }
    const decode = jwt.verify(token as string, config.refresh_secret) as JwtPayload;

    // console.log(decode);
    const user = await pool.query(`
        SELECT * FROM users WHERE email=$1
        `, [decode.email],);

    console.log(user.rows[0]); 
    if (user.rowCount === 0) {
        throw new Error("User Not Fount!")
    }

    if (!user.rows[0].is_active) {
        throw new Error("Forbidden user!")
    }

     const jwtPayload = {
        id: user.rows[0].id,
        name: user.rows[0].name,
        email: user.rows[0].email,
        role: user.rows[0].role,
    };

    // * Access  TOken
    const accessToken = jwt.sign(jwtPayload, config.jwt_secret, { expiresIn: "1h" });

    return {accessToken};
}


export const authService = {
    loginUserIntoDB,
    generateAccessToken,
};