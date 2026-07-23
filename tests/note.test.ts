import  request  from "supertest"
import { prisma } from "../modules/config/prisma"
import app from "../modules/app"

describe("Auth users test",()=>{
    let accessToken:string
    let refreshToken:string
    let noteId:number
    beforeAll(async()=>{
        await prisma.note.deleteMany()
        await prisma.user.deleteMany()
    })
    test("should register user",async()=>{
        const res=await request(app)
        .post("/auth/register")
        .send({email:"testB@mail.com",password:"1234567"})
        expect(res.status).toBe(201)
        expect(res.body.email).toBe("testB@mail.com")
    })
    test("should login user",async()=>{
        const res=await request(app)
        .post("/auth/login")
        .send({email:"testB@mail.com",password:"1234567"})
        expect(res.status).toBe(200)
        expect(res.body.accessToken).toBeDefined()
        expect(res.body.refreshToken).toBeDefined()
        accessToken=res.body.accessToken
        refreshToken=res.body.refreshToken
    })
    test("should create note test",async()=>{
        const res=await request(app)
        .post("/api/notes")
        .set("Authorization",`Bearer ${accessToken}`)
        .send({title:"test",content:"testtest"})
        expect(res.status).toBe(201)
        expect(res.body.title).toBe("test")
        noteId=res.body.id
    })
    test("should get All note test",async()=>{
        const res=await request(app)
        .get("/api/notes?page=1&limit=10")
        .set("Authorization",`Bearer ${accessToken}`)
        expect(res.status).toBe(200)
        expect(Array.isArray(res.body)).toBe(true)
    })
    test("should get note by id test",async()=>{
        const res=await request(app)
        .get(`/api/notes/${noteId}`)
        .set("Authorization",`Bearer ${accessToken}`)
        expect(res.status).toBe(200)
        expect(res.body).toHaveProperty("id")
    })
    test("should update note",async()=>{
        const res=await request(app)
        .put(`/api/notes/${noteId}`)
        .set("Authorization",`Bearer ${accessToken}`)
        .send({title:"put title",content:"put test title"})
        expect(res.status).toBe(200)
        expect(res.body.title).toBe("put title")
    })
    test("should delete note",async()=>{
        const res=await request(app)
        .delete(`/api/notes/${noteId}`)
        .set("Authorization",`Bearer ${accessToken}`)
        expect(res.status).toBe(200)
        expect(res.body.message).toBe("Deleted")
    })
})