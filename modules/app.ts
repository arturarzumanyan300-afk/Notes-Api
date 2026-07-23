import express from "express";
import authRoutes from "./auth/auth.routes"
import noteRoutes from "./note/note.routes"
import swaggerUi from "swagger-ui-express"
import { swaggerSpec } from "./config/swagger";
const app=express()
app.use(express.json())
app.use("/api-docs",swaggerUi.serve,swaggerUi.setup(swaggerSpec))

app.use("/auth",authRoutes)
app.use("/api/notes",noteRoutes)
export default app