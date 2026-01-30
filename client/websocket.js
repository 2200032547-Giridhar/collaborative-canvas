const socket = io("https://collaborative-canvas-f67v.onrender.com/");

const ws = {
  sendStroke: stroke => socket.emit("stroke:add", stroke),
  undo: () => socket.emit("undo"),
  redo: () => socket.emit("redo"),
  onStroke: cb => socket.on("stroke:add", cb),
  onInit: cb => socket.on("state:init", cb),
  onSync: cb => socket.on("state:sync", cb),
  onUsers: cb => socket.on("users:update", cb)
};
