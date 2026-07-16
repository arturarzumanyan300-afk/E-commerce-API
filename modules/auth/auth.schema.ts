import {z} from "zod"
export const registerSchema=z.object({
email:z
.string()
.email("Invalid email"),
password:z
.string()
.min(5,"password min 6 chars")
})

export const loginSchema=z.object({
email:z
.string()
.email("Invalid email"),
password:z
.string()
.min(5,"Password min 6 chars")
})
export const refreshSchema=z.object({
    refreshToken:z
    .string()
    .min(1)
})

export const logoutSchema=z.object({
    refreshToken:z
    .string()
    .min(1)
})
