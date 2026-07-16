import { authMiddleware } from "../../middleware/auth.middleware"
import { validationMiddleware } from "../../middleware/validation.middleware"
import * as categoryController from "./category.controller"
import { Router } from "express"
import { createCategorySchema } from "./category.schema"
const router=Router()


router.post("/",authMiddleware,validationMiddleware(createCategorySchema),categoryController.createCategory)
router.get("/",authMiddleware,categoryController.getCategories)

export default router