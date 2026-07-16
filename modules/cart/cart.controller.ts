import { Request,Response,NextFunction } from "express"
import { AuthRequest } from "../../types/auth.types"
import * as cartService from "./cart.service"

export const addProduct=async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const userId=req.user!.id
        const item=await cartService.addToCart(userId,req.body.productId,req.body.quantity)
        return res.status(201).json(item)
    }catch(err){
        next(err)
    }
}
export const getCart = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {

        const cart = await cartService.getCart(
            req.user!.id
        );

        return res.status(200).json(cart);

    } catch(err) {
        next(err);
    }
};