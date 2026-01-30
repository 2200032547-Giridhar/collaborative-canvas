class DrawingState {
  constructor() {
    this.operations = [];
    this.undone = [];
  }

  addOperation(op) {
    this.operations.push(op);
    this.undone = [];
  }

  undo() {
    const op = this.operations.pop();
    if (op) this.undone.push(op);
  }

  redo() {
    const op = this.undone.pop();
    if (op) this.operations.push(op);
  }

  getState() {
    return this.operations;
  }
}

module.exports = DrawingState;
