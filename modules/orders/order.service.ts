import { prisma } from "../../config/prisma";
import { AppError } from "../../utils/error";


export const createOrder = async (
    userId:number
)=>{


    const cart = await prisma.cart.findUnique({

        where:{
            userId
        },

        include:{
            items:{
                include:{
                    product:true
                }
            }
        }

    });


    if(!cart || cart.items.length === 0){

        throw new Error(
            "Cart is empty"
        );

    }


    const total = cart.items.reduce(
    (sum, item) => {

        return sum + Number(item.product.price) * item.quantity;

    },
    0
);


    const order = await prisma.order.create({

        data:{


            userId,


            total,


            items:{
                create:
                cart.items.map(item=>({

                    productId:item.productId,

                    quantity:item.quantity,

                    price:item.product.price

                }))
            }

        },

        include:{
            items:true
        }

    });



    await prisma.cartItem.deleteMany({

        where:{
            cartId:cart.id
        }

    });



    return order;

};
export const getOrders = async (
    userId:number
)=>{

    return prisma.order.findMany({

        where:{
            userId
        },

        include:{

            items:{
                include:{
                    product:true
                }
            }

        },

        orderBy:{
            createdAt:"desc"
        }

    });

};