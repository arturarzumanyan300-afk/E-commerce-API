import { Router } from "express";
import * as orderController from "./order.controller";
import { authMiddleware } from "../../middleware/auth.middleware";


const router = Router();


// создать заказ из корзины
router.post(
    "/",
    authMiddleware,
    orderController.createOrder
);
router.get(
    "/",
    authMiddleware,
    orderController.getMyOrders
);

export default router;