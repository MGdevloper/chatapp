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
import logout from "./routes/logout.js";
dotenv.config();

const app = express();


let users = [];//[{ room: 'k', username: 'bucher', email: '23bsit024@charusat.edu.in' },{ room: 'i', username: 'atrain', email: '23bsit020@charusat.edu.in' }...]
let roomsdata=[];
app.use(cors({
    origin: "http://192.46.209.204:5173",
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
app.use(logout)
let server = app.listen(process.env.PORT, async () => {
    await dbconnect()
    console.log(`server start at:http://192.46.209.204:${process.env.PORT}`);

})



const io = new Server(server, {

    cors: {
        
        origin: "http://192.46.209.204:5173",
        methods: ["GET", "POST"],
        credentials: true
    }
})

io.on("connection", (socket) => {


    console.log(`user connected:${socket.id}`);

    socket.on("mousemove", (data) => {
        socket.broadcast.emit("dataofmovment", data);
    })

    // socket.on("connect",()=>{
    io.emit("change", io.engine.clientsCount)


    socket.emit("hello", "hello everyone")

    socket.on("disconnect", (reason) => {
        console.log(reason);
        io.emit("change", io.engine.clientsCount)



    })


    socket.on("create-room", async (d) => {

        let rooms = (Array.from(socket.rooms));

        if (io.sockets.adapter.rooms.has(d.room)) {
            socket.emit("room-already-exist", d.room)
        }


        else if (rooms.length > 2) {
            socket.emit("only-one-room-error", rooms[1])

        }
        else {

            console.log("room created", d.room);

            await socket.join(d.room)
            users.push({ room: d.room, username: d.user.username, email: d.user.email })
            io.to(d.room).emit("roomjoined", { users: [{ room: d.room, username: d.user.username, email: d.user.email }], room: d.room })
            socket.emit("room-created", { id: socket.id, room: d.room })
        }
    })


    socket.on("room-destroy", async (d) => {
        console.log(d);

        users = users.filter((user) => user.room != d)
        console.log(users);

        socket.to(d).emit("room-destroyed-by-owner", d)

        socket.emit("room-destroyed", d)
        io.socketsLeave(d);
        roomsdata=roomsdata.filter((d)=>d.room!=d)

        console.log("after roomdestroyed:", roomsdata);
        


    })


    socket.on("join-room", async (data) => {

        console.log(

            io.sockets.adapter.rooms.has(data.room)
        );

        if (io.sockets.adapter.rooms.has(data.room)) {

            users.push({ room: data.room, username: data.user.username, email: data.user.email })
            console.log("in if");

            let filteredusers = users.filter(user => user.room === data.room)

            await socket.join(data.room)
            io.to(data.room).emit("roomjoined", { users: filteredusers, room: data.room })

        }
        else {

            socket.emit("no-room-found", data.room)
        }
    })

    socket.on("leave-room", async (d) => {


        const { id, room, username } = d;

        // getRoomInfo(io,room);
        console.log(users);
        await io.sockets.sockets.get(id)?.leave(room);

        users = users.filter((user) => user.username != username)
        console.log("new users:", users);


        let newuser = users.filter((user) => user.room == room)
        io.to(room).emit("user-leaved", { userremoved: username, newuser })

        socket.emit("userremoved-success", true)
        // getRoomInfo(io,room);


    })

    // Chat message handler
    

    socket.on("message-send",(data)=>{
        console.log(data);
        roomsdata.push(data)

        let newdata=roomsdata.filter((d)=>d.room==data.room)

        io.to(data.room).emit("message",newdata)
        
    })






})
