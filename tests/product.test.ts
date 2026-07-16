import request from "supertest"
import app from "../modules/app"
import { prisma } from "../config/prisma"

describe("Product Crud",()=>{
    let accessToken:string
    let categoryId:number
    beforeAll(async()=>{
        await prisma.product.deleteMany()
        await prisma.category.deleteMany()
        await prisma.user.deleteMany()

        await request(app)
        .post("/auth/register")
        .send({email:"test2@mail.com",password:"1234567"})

        const loginRes=await request(app)
        .post("/auth/login")
        .send({email:"test2@mail.com",password:"1234567"})
        accessToken=loginRes.body.accessToken

        const categoryRes=await request(app)
        .post("/categories")
        .set("Authorization",`Bearer ${accessToken}`)
        .send({name:"Phone"})

        categoryId = categoryRes.body.id || categoryRes.body.categoryId
    })
    test("Create product",async()=>{
        const res=await request(app)
        .post("/products")
        .set("Authorization",`Bearer ${accessToken}`)
        .send({
            title:"Iphone",
            description:"iphone",
            price:100,
            categoryId:categoryId
        })
        expect(res.status).toBe(201)
        expect(res.body.title).toBe("Iphone")
        expect(res.body.categoryId).toBe(categoryId)
    })
     test("Get all products",async()=>{
        const res=await request(app)
        .get("/products")
        .set("Authorization",`Bearer ${accessToken}`)

        expect(res.status).toBe(200)
        expect(Array.isArray(res.body)).toBe(true)
     })
})