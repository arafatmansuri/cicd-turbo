import { prisma } from "@repo/db";
import { WebSocketServer } from "ws";
const server = new WebSocketServer({ port: 3002, host: "0.0.0.0" });

server.on("connection", async (socket) => {
  await prisma.user.create({
    data: {
      username: Math.random().toString(),
      password: Math.random().toString(),
    },
  });
  socket.send("Hi there you are connected to the server");
});
server.on("error", (socket) => {
  console.log(socket.message);
});
