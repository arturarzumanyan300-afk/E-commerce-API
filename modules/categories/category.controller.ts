import {Request,Response, NextFunction } from "express";
import { AuthRequest } from "../../types/auth.types";
import * as categoryService from "./category.service"


export const createCategory=async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const category=await categoryService.createCategory(req.body.name)
        return res.status(201).json(category)
    }catch(err){
        next(err)
    }
}
export const getCategories=async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const category=await categoryService.getCategories()
        return res.json(category)
    }catch(err){
        next(err)
    }
}