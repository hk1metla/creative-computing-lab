/**Commentary

BlingShot is a modern interpretation of the classic snooker game, designed for the web. 
It combines the powerful physics engine Matter.js with the dynamic rendering capabilities of p5.js 
to create an engaging and interactive gaming experience. The project is styled using 
HTML and CSS and enhanced with JavaScript to provide functionality like gameplay, timers, 
power-ups, and responsive controls.

Key Features

1. Cue Control:

	 - There are two ways to control this cue: using a mouse or keyboard.

	 - To switch between these two modes, users need to click the button titled as "Current Mode".

2. Game Start:

	 - Players need to start by placing a cue ball in the “D” zone. 

	 - Dragging the mouse handles “Placement”, where enclosing the “D” mouse area marks grids on ideal surfaces.

	 - It is made sure that the cue ball is not placed in unattainable surfaces thus it keeps the other ball in mind while placing down the cue ball.

3. Control Buttons:

	 - The first drawback in native games for cue ball precision placement is snooker games requiring the control of other balls, therefore, development leading to the permanent control of cue balls on the appropriate surfaces using touchscreen ever invention. And we have the rating to prove that it works well for about$60 a pop. 

			 1. Controller Mode Button. A keyboard or mouse controls the game. 

			 2. Reset Position Button. This button resets the placement of billiard balls. 

			 3. Random Red Balls Button**. switches the position of only red balls remaining colored ones fixed.

			 4. Random All Balls Button. This button randomizes all balls.
4. Timer

	- Timer is essential in a game like snooker so that the user knows how much time has been spent while playing.

			1. Start button to start the time before playing the game to keep track of time.

			2. Stop time button to record the time precisely so the user knows at the end of the game play that how many minutes the user played the game.

			3. When the timer stops it gives an alert for the user to know how much time is spent.

5. Responsive Design:

		1. The interface includes a modern navigation bar with a logo, title, and dropdown menus.
		2. A circular menu button toggles additional game controls, such as resetting 
			 ball positions or randomizing their layout.

6. Physics Simulation:

		1. The game uses Matter.js to simulate realistic physics for the balls, cue, and table elements.
		2. Forces and collisions are calculated in real-time to provide smooth and accurate 
			 gameplay mechanics.

Power-Up Extensions

In addition to initial extensions, I have also provided the players with power-ups which are 
quite engaging.


Technologies Used

Matter.js: 
	- Handles physics and collision detection.
p5.js: 
	- Renders the game graphics and manages the game loop.

 */



/** @type {PoolTable} */
let poolTable;
/** @type {BallManager} */
let ballManager;
/**@type {Cue} */
let cue;

function setup() {
	// creates the canvas and makes it a parent of div with id content
	c = createCanvas(DefaultCanvastWidth, DefaultCanvasHeight);
	c.parent("#content");

	manageAllHtmlElementSetUp();

	// initiate all high level variables
	poolTable = new PoolTable();
	ballManager = new BallManager();
	cue = new Cue();
}

function draw() {
	background(0);

	// display all the objects
	poolTable.display();
	ballManager.display();
	cue.display();

	// update all the objects that require updating
	ballManager.update();
	if (timerInterval !== null && !BallManager.redBalls.some(ball => ball.inWorld) &&
		!BallManager.ColouredBalls.some(ball => ball.inWorld)) stopTimer();
	cue.update();
	Engine.update(engine);
}

function keyPressed() {
	// key commands to set position of the balls
	// for default position
	if (keyCode == 49 || keyCode == 97) {
		ballManager.setAllBallPositionsDefault();
		cue.setPlacementState();
		console.log("reset position");
	}
	// for red balls random position
	else if (keyCode == 50 || keyCode == 98) {
		ballManager.setRedBallRandom();
		cue.setPlacementState();
		console.log("randomise red ball");
	}
	// for all balls random position
	else if (keyCode == 51 || keyCode == 99) {
		ballManager.setAllBallRandom();
		cue.setPlacementState();
		console.log("randomise all ball");
	}
}

function keyReleased() {
	// used to shoot the cue if it is in keyboard mode
	if (controllerMode.innerHTML == "keyboard") cue.shootControllerKeyboard();
}

function mouseReleased() {
	// used to shoot the cue if it is in mouse mode
	if (controllerMode.innerHTML == "mouse") cue.shootControllerMouse();
}

function manageAllHtmlElementSetUp() {
	// set all variables with their appropriate html counter-part
	ScoreValue = document.getElementById("score-value");
	angleValue = document.getElementById("angle-value");
	powerValue = document.getElementById("power-value");
	controllerMode = document.getElementById("controller-mode-text");

	// set gap between power up buttons
	/**@type {HTMLElement} */
	var elem = document.getElementById("power-ups");
	elem.style.setProperty(
		"row-gap",
		String(DefaultCanvasHeight / (1 + elem.childElementCount)) + "px"
	);

	// set gap between control buttons
	elem = document.getElementById("button-list");
	elem.style.setProperty(
		"column-gap",
		String(DefaultCanvastWidth / (2 + elem.childElementCount)) + "px"
	);

	// create a current power up heading
	/**@type {HTMLDivElement} */
	let powerUpDisplay = document.createElement("div");
	powerUpDisplay.className = "value-tracker";
	document.getElementById("content").appendChild(powerUpDisplay);

	powerUpDisplay.appendChild(PowerUpHeaderText);
	powerUpDisplay.appendChild(IncreasePowerIdentifier);
	powerUpDisplay.appendChild(IncreaseSizeIdentifier);
}
