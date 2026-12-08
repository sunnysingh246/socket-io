import express from 'express';
import { Server } from 'socket.io';
import { createServer } from 'node:http';
import { create } from 'node:domain';

const port = 3000;
const app = express();

//app.use(express.json())
const server = new createServer(app)
const io = new Server(server)

app.get('/', (req, res) => {
    res.send("Hello from server !!!")
})

io.on("connection", (socket) => {
    console.log("User connected")
    console.log("ID:", socket.id)
})

app.listen(port, () => {
    console.log(`Server is runnning on port ${port}`)
})
