function StarShape() {
  this.icon = "assets/star.png";
  this.name = "star";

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
        //darwing a 5 point star
        //by looping over 0-TWO_PI at 5 points joining points one two different radii
        let X = (mouseX + startMouseX) / 2;
        let Y = (mouseY + startMouseY) / 2;
        let radius1 = dist(startMouseX,startMouseY,mouseX,mouseY)/2;
        let radius2 = radius1/2;
        let an = TWO_PI/5;
        beginShape();
        for(let i = PI/12;i<TWO_PI;i+=an){
          let x = X + cos(i)*radius2;
          let y = Y + sin(i)*radius2;
          vertex(x,y);
          x = X + cos(i + an/2)*radius1;
          y = Y + sin(i + an/2)*radius1;
          vertex(x,y);
        }
        endShape();
        
      }
    } else if (drawing) {
      drawing = false;
      startMouseX = -1;
      startMouseY = -1;
    }
  };
}
