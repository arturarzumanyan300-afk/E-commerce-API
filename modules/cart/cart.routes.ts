import { authMiddleware } from "../../middleware/auth.middleware"
import { validationMiddleware } from "../../middleware/validation.middleware"
import * as cartController from "./cart.controller"
import { Router } from "express"
import { addToCartSchema } from "./cart.schema"
const router=Router()

router.post("/",authMiddleware,validationMiddleware(addToCartSchema),cartController.addProduct)
router.get("/",authMiddleware,cartController.getCart)

export default router