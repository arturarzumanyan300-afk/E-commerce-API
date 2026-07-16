import { Router } from "express";
const router=Router()
import * as authController from "./auth.controller"
import { validationMiddleware } from "../../middleware/validation.middleware";
import { loginSchema, logoutSchema, refreshSchema, registerSchema } from "./auth.schema";
import { authMiddleware } from "../../middleware/auth.middleware";

router.post("/register",validationMiddleware(registerSchema),authController.register)
router.post("/login",validationMiddleware(loginSchema),authController.login)
router.post("/refresh",authMiddleware,validationMiddleware(refreshSchema),authController.refresh)
router.post("/logout",authMiddleware,validationMiddleware(logoutSchema),authController.logout)
export default router