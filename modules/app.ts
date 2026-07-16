import express from "express";
import authRoutes from './auth/auth.routes'
import categoryRoutes from "./categories/category.routes"
import productRoutes from "./products/product.routes"
import cartRoutes from "./cart/cart.routes"
import orderRoutes from "./orders/order.routes"
const app=express()
app.use(express.json())

app.use("/auth",authRoutes)
app.use("/categories",categoryRoutes)
app.use("/products",productRoutes)
app.use("/carts",cartRoutes)
app.use("/orders",orderRoutes)


export default app