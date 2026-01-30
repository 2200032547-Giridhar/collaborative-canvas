const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight - 50;

let operations = [];

function drawStroke(stroke) {
  const pts = stroke.points;
  if (pts.length < 2) return;

  ctx.strokeStyle = stroke.tool === "eraser" ? "#fff" : stroke.color;
  ctx.lineWidth = stroke.width;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);

  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i].x, pts[i].y);
  }

  ctx.stroke();
}

function redraw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  operations.forEach(op => drawStroke(op.stroke));
}

function setOperations(newOps) {
  operations = newOps;
  redraw();
}
