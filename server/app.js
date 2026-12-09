import express from 'express';
import { Server } from 'socket.io';
import { createServer } from 'node:http';
import cors from 'cors'

const port = 3000;
const app = express();

//app.use(express.json())
const server = new createServer(app)
const io = new Server(server, {
    cors: {
        origin: "https://localhost:5173",
        methods: ["GET", "POST"],
        credentials: true
    }
})

app.use(cors(
    {
        origin: "https://localhost:5173",
        methods: ["GET", "POST"],
        credentials: true
    }
))

app.get('/', (req, res) => {
    res.send("Hello from server !!!")
})

io.on("connection", (socket) => {
    console.log("User connected", socket.id)
    socket.on("message", ({ room, message }) => {
        console.log({ room, message })
        io.to(room).emit("receive-message", message)
    })

    socket.on("disconnect", () => {
        console.log("user disconnected", socket.id)
    });
})

server.listen(port, () => {
    console.log(`Server is runnning on port ${port}`)
})
