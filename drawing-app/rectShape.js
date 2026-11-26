function RectShape() {
  this.icon = "assets/rectTool.png";
  this.name = "rect";

  var startMouseX = -1;
  var startMouseY = -1;
  var drawing = false;

  this.draw = function () {
    if (mouseIsPressed) {
      if (startMouseX == -1) {
        startMouseX = mouseX;
        startMouseY = mouseY;
        drawing = true;
        loadPixels();
      } else {
        updatePixels();
        let Width = mouseX - startMouseX;
        let Height = mouseY - startMouseY;
        rect(startMouseX, startMouseY, Width, Height);
      }
    } else if (drawing) {
      drawing = false;
      startMouseX = -1;
      startMouseY = -1;
    }
  };
}
