import { prisma } from "../../config/prisma"

export const addToCart=async(userId:number,productId:number,quantity:number)=>{
    let cart=await prisma.cart.findUnique({where:{userId}})
    if(!cart){
        cart=await prisma.cart.create({data:{userId}})
    }
    const item=await prisma.cartItem.findFirst({where:{cartId:cart.id,productId}})
    if(item){return prisma.cartItem.update({where:{id:item.id},data:{quantity:item.quantity+quantity}})}
    return prisma.cartItem.create({data:{cartId:cart.id,productId,quantity}})
}
export const getCart=async(userId:number)=>{
    return prisma.cart.findUnique({where:{userId},include:{items:{include:{product:true}}}})
}