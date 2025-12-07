import express, { json } from "express"
import dotenv from "dotenv"
import { Server } from "socket.io";
import cors from "cors"
import { dbconnect } from "./utils/dbconnect.js";
import Login from "./routes/login.js";
import register from "./routes/register.js";
import verify from "./routes/verify.js";
import cookieParser from "cookie-parser";
import check from "./routes/check.js"
dotenv.config();

const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true
}))

app.use(express.json())
app.use(cookieParser())
app.get("/", (req, res) => {
    res.send("server is running");
})

app.use(Login)
app.use(register)
app.use(verify)
app.use(check)
let server = app.listen(process.env.PORT, async () => {
    await dbconnect()
    console.log(`server start at:http://localhost:${process.env.PORT}`);

})



const io = new Server(server, {

    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"],
        credentials: true
    }
})

io.on("connection", (socket) => {
    console.log(`user connected:${socket.id}`);

    
    socket.on("mousemove", (data) => {
        socket.broadcast.emit("dataofmovment", data);
    })
})
