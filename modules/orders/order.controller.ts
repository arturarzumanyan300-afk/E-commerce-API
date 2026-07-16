import { Response, NextFunction } from "express";
import { AuthRequest } from "../../types/auth.types";
import * as orderService from "./order.service";


export const createOrder = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {

    try {

        const order = await orderService.createOrder(
            req.user!.id
        );


        return res.status(201).json(order);


    } catch (err) {

        next(err);

    }

};
export const getMyOrders = async (
    req:AuthRequest,
    res:Response,
    next:NextFunction
)=>{

    try{

        const orders = await orderService.getOrders(
            req.user!.id
        );


        return res.status(200).json(orders);


    }catch(err){

        next(err);

    }

};