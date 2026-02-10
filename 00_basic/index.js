import express from "express";
import http from "node:http";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { Server } from "socket.io";

const app = express();

const server = http.createServer(app);
const io = new Server(server);

const __dirname = dirname(fileURLToPath(import.meta.url));

app.get("/", (req, res) => res.sendFile(join(__dirname, "index.html")));

io.on("connection", (client) => {
  console.log("User connected to the server");

  client.emit("message", "Wellcome to socket.io practice");

  client.on("data", (data) => {
    console.log(data);
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log("Server running on the port 3000");
});
