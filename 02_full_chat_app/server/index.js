import express from "express";
import http from "node:http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

io.on("connection", (client) => {
  console.log("New user now connected.");
  client.on("messages", (msg) => {
    io.emit("messages", msg);
  });

  client.on("disconnect", () => {
    console.log("User disconnected.");
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on the port ${PORT}`);
});
