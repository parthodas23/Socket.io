import express from "express";
import http from "node:http";
import { Server } from "socket.io";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const __dirname = dirname(fileURLToPath(import.meta.url));

app.get("/", (req, res) => res.sendFile(join(__dirname, "index.html")));

io.on("connection", (client) => {
  client.on("chat-messages", (msg) => {
    io.emit("chat-messages", msg);
  });
});

server.listen(3000, () => {
  console.log("Server running on the port 3000");
});
