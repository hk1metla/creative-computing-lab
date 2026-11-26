function Eraser() {
  //set an icon and a name for the object
  this.icon = "assets/eraser.png";
  this.name = "eraser";
  this.radius = createSlider(1, 100, 1, 1).parent(select(".options")).hide();

  this.draw = function () {
    if (mouseIsPressed) {
      this.erase(mouseX, mouseY);
    }
  };

  this.erase = function (x, y) {
    loadPixels();
    for (let i = -this.radius.value(); i < this.radius.value(); i++) {
      for (let j = -this.radius.value(); j < this.radius.value(); j++) {
        let pixelX = x + i;
        let pixelY = y + j;
        if (pixelX >= 0 && pixelX < width && pixelY >= 0 && pixelY < height) {
          let index = (pixelX + pixelY * width) * 4;

          pixels[index] = 255;
          pixels[index + 1] = 255;
          pixels[index + 2] = 255;
          pixels[index + 3] = 0;
        }
      }
    }
    updatePixels();
  };

  this.unselectTool = function () {
    this.radius.hide();
  };

  //adds a button and click handler to the options area. When clicked
  //toggle the line of symmetry between horizonatl to vertical
  this.populateOptions = function () {
    this.radius.show();
  };
}
