import { prisma } from "../../config/prisma"


export const createCategory=async(name:string)=>{
    return prisma.category.create(
        {
            data:{name}
        }
    )
}
export const getCategories=async()=>{
    return prisma.category.findMany()
}