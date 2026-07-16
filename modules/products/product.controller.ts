import {Request,Response, NextFunction } from "express"
import { AuthRequest } from "../../types/auth.types"
import * as productService from "./product.service"

export const createProduct=async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const product=await productService.createProduct(req.body)
        return res.status(201).json(product)
    }catch(err){
        next(err)
    }
}
export const getProduct=async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const product=await productService.getProduct()
        return res.json(product)
    }catch(err){
        next(err)
    }
}