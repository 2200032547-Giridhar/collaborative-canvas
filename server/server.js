const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { getRoom } = require("./rooms");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("client"));

io.on("connection", socket => {
  const roomId = "default";
  const userId = socket.id;

  socket.join(roomId);
  const room = getRoom(roomId);

  room.users.set(userId, { id: userId });

  socket.emit("state:init", room.state.getState());
  io.to(roomId).emit("users:update", [...room.users.keys()]);

  socket.on("stroke:add", stroke => {
    room.state.addOperation({ type: "stroke", stroke });
    socket.to(roomId).emit("stroke:add", stroke);
  });

  socket.on("undo", () => {
    room.state.undo();
    io.to(roomId).emit("state:sync", room.state.getState());
  });

  socket.on("redo", () => {
    room.state.redo();
    io.to(roomId).emit("state:sync", room.state.getState());
  });

  socket.on("disconnect", () => {
    room.users.delete(userId);
    io.to(roomId).emit("users:update", [...room.users.keys()]);
  });
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
