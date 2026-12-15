import dotenv from "dotenv";
import path from "path";

dotenv.config({path: path.join(process.cwd(), ".env")});

const config = {
    port: process.env.PORT,
    dbString: process.env.DB_URL as string, jwt_secret: process.env.JWT_SECRET as string,refresh_secret: process.env.JWT_Refresh_SECRET as string,
};


export default config;