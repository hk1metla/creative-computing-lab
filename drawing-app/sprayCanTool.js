function SprayCan() {
  this.icon = "assets/sprayTool.png";
  this.name = "spray";

  this.points = 13;
  this.spread = 10;

  this.draw = function () {
    if (mouseIsPressed) {
      let pointsAdded = this.points;
      while (pointsAdded) {
        let x = random(mouseX - this.spread, mouseX + this.spread);
        let y = random(mouseY - this.spread, mouseY + this.spread);

        if (dist(x, y, mouseX, mouseY) < this.spread) {
          point(x, y); //this would make a round spray instead of rectangle
          pointsAdded--;
        }
      }
    }
  };
}
