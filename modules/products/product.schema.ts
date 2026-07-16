import {string, z} from "zod"
export const createProductSchema=z.object({
    title:z
    .string()
    .min(3),
    price:z
    .number()
    .positive(),
    description:z
    .string()
    .min(5),
    categoryId:z
    .number()
    .int()
   
})