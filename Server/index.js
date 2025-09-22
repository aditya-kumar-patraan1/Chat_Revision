const express = require("express");
const app = express();
const { Server } = require("socket.io");
const http = require("http");
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });
const portNo = process.env.LOCALHOST || 8000;

require("dotenv").config();

io.on("connection", (socket) => {
    // console.log(`User connected with socket id : ${socket.id}`);

    socket.on("send:message", ({message,username}) => {
        // console.log(`message is : ${message}`);
        // console.log(`username is : ${username}`);
        io.emit("get:message", {message,username});
    });

    socket.on("disconnect", () => {
        // console.log(`User disconnected with socket id : ${socket.id}`);
    });
});

server.listen(portNo, () => {
    // console.log(`App running at port number ${portNo}`);
});
