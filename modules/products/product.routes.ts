import { validationMiddleware } from "../../middleware/validation.middleware"
import * as productController from "./product.controller"
import { Router } from "express"
import { createProductSchema } from "./product.schema"
import { authMiddleware } from "../../middleware/auth.middleware"
const router=Router()

router.post("/",authMiddleware,validationMiddleware(createProductSchema),productController.createProduct)
router.get("/",authMiddleware,productController.getProduct)

export default router