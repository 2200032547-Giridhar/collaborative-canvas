const DrawingState = require("./drawing-state");

const rooms = new Map();

function getRoom(roomId) {
  if (!rooms.has(roomId)) {
    rooms.set(roomId, {
      users: new Map(),
      state: new DrawingState()
    });
  }
  return rooms.get(roomId);
}

module.exports = { getRoom };
