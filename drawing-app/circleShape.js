function CircleShape() {
  this.icon = "assets/circle.png";
  this.name = "circle";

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
        let X = (mouseX + startMouseX) / 2;
        let Y = (mouseY + startMouseY) / 2;
        let Width = mouseX - startMouseX;
        let Height = mouseY - startMouseY;
        ellipse(X, Y, Width, Height);
      }
    } else if (drawing) {
      drawing = false;
      startMouseX = -1;
      startMouseY = -1;
    }
  };
}
