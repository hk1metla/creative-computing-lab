function TriangleShape() {
  this.icon = "assets/triangle.png";
  this.name = "triangle";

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
        //for triangle we need 3 poitns

        let Width = mouseX - startMouseX;
        let Height = mouseY - startMouseY;
        let pt1X = startMouseX + Width / 2;
        let pt1Y = startMouseY;

        let pt2X = startMouseX;
        let pt2Y = startMouseY + Height;

        let pt3X = startMouseX + Width;
        let pt3Y = startMouseY + Height;

        triangle(pt1X,pt1Y,pt2X,pt2Y,pt3X,pt3Y);
      }
    } else if (drawing) {
      drawing = false;
      startMouseX = -1;
      startMouseY = -1;
    }
  };
}
