import { prisma } from "../../config/prisma"

export const createProduct=async(data:any)=>{
    return prisma.product.create({data})
}
export const getProduct=async()=>{
    return prisma.product.findMany({
        include:{category:true}
    })
}