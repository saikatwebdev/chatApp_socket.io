import express from "express"
import { Server } from "socket.io";
import http, { createServer } from "http"
import cors from 'cors'
const app = express();
const port = 3000;

const server = http.createServer(app);
const io = new Server(server, {
    cors:{
        origin:"http://localhost:5173",
        methods: ["GET", "POST"],
        credentials: true
    }
});

app.use(cors())

io.on("connection", (socket)=>{
    console.log("User connected", socket.id);


    socket.on("message", ( data)=>{
        console.log(data);
        io.to(data.room).emit("recieve-message", data);
    })

    socket.on("disconnect", ()=>{
        console.log(`User disconnected ${socket.id}`)
    })
})

app.get('/', (req, res)=>{
    res.send("hello");
})


server.listen(port, ()=>{
    console.log(`port is running on ${port}`)
})