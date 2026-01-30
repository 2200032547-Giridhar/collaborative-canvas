let currentStroke = null;
let tool = "brush";

const color = document.getElementById("color");
const width = document.getElementById("width");
const brushBtn = document.getElementById("brush");
const eraserBtn = document.getElementById("eraser");
const usersLabel = document.getElementById("users");

brushBtn.classList.add("active");

brushBtn.onclick = () => {
  tool = "brush";
  brushBtn.classList.add("active");
  eraserBtn.classList.remove("active");
};

eraserBtn.onclick = () => {
  tool = "eraser";
  eraserBtn.classList.add("active");
  brushBtn.classList.remove("active");
};

canvas.addEventListener("pointerdown", e => {
  currentStroke = {
    id: crypto.randomUUID(),
    color: color.value,
    width: +width.value,
    tool,
    points: [{ x: e.offsetX, y: e.offsetY }]
  };
});

canvas.addEventListener("pointermove", e => {
  if (!currentStroke) return;

  const point = { x: e.offsetX, y: e.offsetY };
  currentStroke.points.push(point);

  drawStroke(currentStroke);
});

canvas.addEventListener("pointerup", () => {
  if (!currentStroke) return;

  ws.sendStroke(currentStroke);

  operations.push({ type: "stroke", stroke: currentStroke });

  currentStroke = null;
});

ws.onStroke(stroke => {
  operations.push({ type: "stroke", stroke });
  drawStroke(stroke);
});

ws.onInit(setOperations);
ws.onSync(setOperations);

document.getElementById("undo").onclick = () => ws.undo();
document.getElementById("redo").onclick = () => ws.redo();

ws.onUsers(users => {
  usersLabel.innerText = "Online users: " + users.length;
});
