import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(cors({
    origin: process.env.Cors_Origin,
    credentials : true
}))

app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use(express.static("public"))
app.use(cookieParser())

// routes import..
import userRouter from "./routes/user.route.js";

//routes declaration...
app.use("/api/v1/user", userRouter);   // route will be like http://localhost:8000/api/v1/user/register


app.get('/', (req, res) => {
    res.send("Server is running...");
})

export { app };