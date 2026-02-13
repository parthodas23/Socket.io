import express from "express";
import { Server } from "socket.io";
import http from "node:http";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const __dirname = dirname(fileURLToPath(import.meta.url));

app.get("/", (req, res) => res.sendFile(join(__dirname, "index.html")));

io.on("connection", (client) => {
    client.on('messages',(msg)=>{
        io.emit("messages",msg)
    })
//   console.log(client);
});
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on the port ${PORT}`);
});
