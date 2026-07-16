import request from "supertest";
import app from "../modules/app";
import { prisma } from "../config/prisma";

describe("Category API", () => {
    let accessToken:string
  beforeAll(async () => {
    await prisma.product.deleteMany();
    await prisma.category.deleteMany()
    await prisma.user.deleteMany()
    await request(app)
    .post("/auth/register")
    .send({email:"test1@mail.com",password:"1234567"})
    const loginRes =await request(app)
    .post("/auth/login")
    .send({email:"test1@mail.com",password:"1234567"})
    accessToken=loginRes.body.accessToken
  })

  test("should create category", async () => {
    const res = await request(app)
      .post("/categories")
      .set("Authorization",`Bearer ${accessToken}`)
      .send({ name: "Electronics" });

    expect(res.status).toBe(201);
    expect(res.body.name).toBe("Electronics");
  });

  test("should get all categories", async () => {
    const res = await request(app)
    .get("/categories")
    .set("Authorization",`Bearer ${accessToken}`)


    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});