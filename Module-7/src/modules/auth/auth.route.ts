import { Router } from "express";
import { authController } from "./auth.controller";
import globalErrorHandler from '../../middleware/globalErrorHandler';


const router = Router()

router.post("/login", authController.loginUser) 

router.post("/refresh-token", authController.GenerateToken)

export const authRoute = router;