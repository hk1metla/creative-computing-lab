function setup() {
  canvasContainer = select("#content");
  var c = createCanvas(
    canvasContainer.size().width,
    canvasContainer.size().height
  );
  c.parent("content");

  helpers = new HelperFunctions();
  colourP = new ColourPalette();
  toolbox = new Toolbox();
  toolbox.addTool(new FreehandTool());
  toolbox.addTool(new LineToTool());
  toolbox.addTool(new SprayCan());
  toolbox.addTool(new mirrorDrawTool());
  toolbox.addTool(new Eraser());
  toolbox.addTool(new RectShape());
  toolbox.addTool(new CircleShape());
  toolbox.addTool(new TriangleShape());
  toolbox.addTool(new StarShape());

  background(255);
}

function draw() {
  // call the draw function from the selected tool.
  // hasOwnProperty is a javascript function that tests
  // if an object contains a particular method or property
  // if there isn't a draw method the app will alert the user
  if (toolbox.selectedTool.hasOwnProperty("draw")) {
    toolbox.selectedTool.draw();
  } else {
    alert("it doesn't look like your tool has a draw method!");
  }
}
