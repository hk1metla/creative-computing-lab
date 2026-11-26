// matterSetup.js
const Engine = Matter.Engine,
  Render = Matter.Render,
  Runner = Matter.Runner,
  Body = Matter.Body,
  Bodies = Matter.Bodies,
  Composite = Matter.Composite,
  Composites = Matter.Composites,
  Collision = Matter.Collision,
  Constraint = Matter.Constraint,
  Mouse = Matter.Mouse,
  MouseConstraint = Matter.MouseConstraint,
  Events = Matter.Events,
  Vector = Matter.Vector;

/**@type {number} Change this value to alter the size of the canvas */
const DefaultCanvastWidth = 1200; // Wider canvas for a modern layout

/**@readonly @type {number} DO NOT CHANGE*/
const DefaultCanvasHeight = DefaultCanvastWidth / 2.2; // Adjusted height for better proportions

/**@readonly @type {number} DO NOT CHANGE*/
const DefaultDiameter = DefaultCanvastWidth / 38; // Adjusted ball size

/**@readonly @type {Matter.Engine} */
let engine = Engine.create();
engine.gravity.y = 0;
engine.gravity.x = 0;

// Tracks variables for user interaction
/**@type {HTMLSpanElement} */
let ScoreValue = document.getElementById("score-value");
/**@type {HTMLSpanElement} */
let angleValue = document.getElementById("angle-value");
/**@type {HTMLSpanElement} */
let powerValue = document.getElementById("power-value");
/**@type {HTMLSpanElement} */
let controllerMode = document.getElementById("controller-mode-text");

// Variables for active power-ups
/**@type {HTMLHeadingElement} */
let PowerUpHeaderText = document.createElement("h3");
PowerUpHeaderText.innerHTML = "ACTIVE POWER UP";
/**@type {HTMLParagraphElement} */
let IncreasePowerIdentifier = document.createElement("p");
IncreasePowerIdentifier.innerHTML = "Increased power active";
IncreasePowerIdentifier.style.setProperty("display", "none");
/**@type {HTMLParagraphElement} */
let IncreaseSizeIdentifier = document.createElement("p");
IncreaseSizeIdentifier.innerHTML = "Double size active";
IncreaseSizeIdentifier.style.setProperty("display", "none");

function switchControllerMode() {
  if (controllerMode.innerHTML === "keyboard")
    controllerMode.innerHTML = "mouse";
  else controllerMode.innerHTML = "keyboard";
}
