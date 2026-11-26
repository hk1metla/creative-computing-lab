class Cue {
	/**@readonly @enum {string} */
	static states = { place: 0, shot: 1, move: 2 };

	
	constructor() {
		/**@type {number} */
		this.currentState;

		/**@type {Ball} */
		this.ball = new Ball(
			DefaultCanvastWidth,
			DefaultCanvasHeight,
			255,
			255,
			255,
			"CUE"
		);

		this.DefaultCollisionFilter = this.ball.body.collisionFilter;

		/**@type {number} this is used to store the angle of the shot*/
		this.angle = 0;

		/**@type {number} */
		this.power = 0;

		/**@type {number}*/
		this.maxPower = DefaultDiameter * 1.25;

		/**@type {boolean} */
		this.sizeEnlarged = false;

		// sets the ball into placement mode
		this.setPlacementState();

		Events.on(engine, "collisionStart", function (events) {
			events.pairs.forEach(function (item) {
				if (item.bodyA.label == "CUE") {
					console.log(
						"collision with CUE detected, Cue collided with " +
						item.bodyB.label
					);
				} else if (item.bodyB.label == "CUE") {
					console.log(
						"collision with CUE detected, Cue collided with " +
						item.bodyA.label
					);
				}
			});
		});
	}

	/**
	 * 
	 * @returns {void}
	 */
	setPlacementState() {
		if (this.currentState == Cue.states.place) return;

		this.ball.body.collisionFilter = {
			group: -1,
			mask: 0,
		};

		this.currentState = Cue.states.place;
	}

	/**
	 * 
	 * @returns {void}
	 */
	setMovementState() {
		if (this.currentState == Cue.states.move) return;

		this.ball.body.collisionFilter = this.DefaultCollisionFilter;

		Body.setVelocity(this.ball.body, { x: 0, y: 0 });

		this.currentState = Cue.states.move;
		startTimer();
	}

	/**
	 * this sets the cue into shot state if it is in movement state
	 * @returns {void}
	 */
	setShotState() {
		if (this.currentState != Cue.states.move) return;

		if (
			this.ball.body.velocity.x > 0.025 ||
			this.ball.body.velocity.y > 0.025 ||
			this.ball.body.velocity.x < -0.025 ||
			this.ball.body.velocity.y < -0.025
		)
			return;

		this.currentState = Cue.states.shot;
	}

	/**
	 * 
	 * @returns {void}
	 */
	Shoot() {
		if (this.currentState != Cue.states.shot) return;

		Body.setVelocity(this.ball.body, {
			x: this.power * cos(this.angle * PI),
			y: this.power * sin(this.angle * PI),
		});

		this.currentState = Cue.states.move;
		startTimer();
	}

	/**
	 * 
	 * @returns {void}
	 */
	display() {
		if (this.currentState == Cue.states.place) {
			push();
			this.ball.color.setAlpha(128);

			if (this.checkIfPositionValid() == true) {
				Body.setPosition(this.ball.body, { x: mouseX, y: mouseY });
				this.ball.display();
			}
			this.ball.color.setAlpha(255);
			pop();
			return;
		}

		if (this.currentState == Cue.states.shot) {
			push();
			translate(this.ball.body.position.x, this.ball.body.position.y);
			rotate(this.angle * PI);

			let gradient = drawingContext.createLinearGradient(
				-DefaultDiameter * 6.5,
				0,
				DefaultDiameter * 2,
				0
			);
			gradient.addColorStop(0, "#8B4513"); // Brown
			gradient.addColorStop(0.5, "#D2B48C"); // Tan
			gradient.addColorStop(1, "#FFD700"); // Gold
			drawingContext.fillStyle = gradient;

			// Draw the cue stick
			rect(
				-DefaultDiameter * 6.5,
				-DefaultDiameter / 6,
				DefaultDiameter * 7,
				DefaultDiameter / 3
			);

			// Tapered End
			fill(139, 69, 19); // SaddleBrown
			triangle(
				-DefaultDiameter * 7,
				-DefaultDiameter / 6,
				-DefaultDiameter * 6.5,
				DefaultDiameter / 6,
				-DefaultDiameter * 7.5,
				0
			);

			// New Design: Silver Tip
			fill(192, 192, 192); // Silver
			ellipse(
				-DefaultDiameter * 7.8,
				0,
				DefaultDiameter / 3,
				DefaultDiameter / 3
			);

			// Power Arrow
			fill(0, 255, 0); // Bright Green
			const RectLength = map(
				this.power,
				0,
				this.maxPower,
				DefaultDiameter,
				DefaultDiameter * 2,
				true
			);
			rect(0, -DefaultDiameter / 10, RectLength, DefaultDiameter / 5);

			// Power Arrow Tip
			triangle(
				RectLength,
				-DefaultDiameter / 4,
				RectLength,
				DefaultDiameter / 4,
				RectLength + DefaultDiameter / 2,
				0
			);

			pop();
		}

		this.ball.display();
	}


	/**
	 * function that is used to update
	 * and control the cue
	 * @returns {void}
	 */
	update() {
		// command to run if the code is in place ball state
		if (this.currentState == Cue.states.place) {
			if (this.checkIfPositionValid() && mouseIsPressed) {
				this.setMovementState();
			}
			return;
		}

		// code to place the cue into placement state if it falls into the gutters
		for (let i = 0; i < PoolTable.HoleLocation.length; i++) {
			const hole = PoolTable.HoleLocation[i];
			if (
				dist(
					this.ball.body.position.x,
					this.ball.body.position.y,
					hole.x,
					hole.y
				) <=
				DefaultDiameter * 0.75
			) {
				alert("You put the wrong ball");
				ScoreValue.innerHTML = Number(ScoreValue.innerHTML) - 1;
				this.setPlacementState();
				break;
			}
		}

		if (controllerMode.innerHTML == "keyboard") {
			
			const DefaultPowerIncrement = this.maxPower / 100;
			const DefaultAngleIncrement = 0.01;
			if (keyIsPressed) {
				if (keyCode == 37) {
					this.power -= DefaultPowerIncrement;
					this.power = max(0, this.power);
				} else if (keyCode == 39) {
					this.power += DefaultPowerIncrement;
					this.power = min(this.maxPower, this.power);
				} else if (keyCode == 40) {
					this.angle += DefaultAngleIncrement;
					this.angle = this.angle % 2;
				} else if (keyCode == 38) {
					this.angle -= DefaultAngleIncrement;
					this.angle = this.angle % -2;
				}
			}
		} else {
			this.power = map(
				dist(
					mouseX,
					mouseY,
					this.ball.body.position.x,
					this.ball.body.position.y
				),
				0,
				DefaultDiameter * 4,
				0,
				this.maxPower,
				true
			);

			this.angle =
				atan2(
					mouseY - this.ball.body.position.y,
					mouseX - this.ball.body.position.x
				) / PI;
		}

		// testing purpose code to see the value of angle and power
		powerValue.innerHTML = round((this.power / this.maxPower) * 100, 1);
		angleValue.innerHTML = round(this.angle, 1);
	}

	/**
	 * 
	 * @returns {boolean}
	 */
	checkIfPositionValid() {
		if (
			dist(mouseX, mouseY, PoolTable.dLocation.x, PoolTable.dLocation.y) >
			PoolTable.dLocation.radius / 2
		) {
			return false;
		}

		if (mouseX > PoolTable.dLocation.x) {
			return false;
		}

		for (let i = 0; i < BallManager.redBalls.length; i++) {
			const e = BallManager.redBalls[i];
			if (
				dist(mouseX, mouseY, e.body.position.x, e.body.position.y) <=
				this.ball.body.circleRadius + DefaultDiameter / 2
			) {
				return false;
			}
		}
		for (let i = 0; i < BallManager.ColouredBalls.length; i++) {
			const e = BallManager.ColouredBalls[i];
			if (
				dist(mouseX, mouseY, e.body.position.x, e.body.position.y) <=
				this.ball.body.circleRadius + DefaultDiameter / 2
			) {
				return false;
			}
		}

		return true;
	}

	/**
	 * @method
	 * 
	 * @returns {void}
	 */
	shootControllerKeyboard() {
		if (controllerMode.innerHTML != "keyboard") return;
		// 
		if (keyCode == 32) {
			if (cue.currentState == Cue.states.move) cue.setShotState();
			else if (cue.currentState == Cue.states.shot) cue.Shoot();
		}
	}

	/**
	 * @method
	 * 
	 * @returns {void}
	 */
	shootControllerMouse() {
		if (controllerMode.innerHTML != "mouse") return;

		if (cue.currentState == Cue.states.move) cue.setShotState();
		else if (cue.currentState == Cue.states.shot) cue.Shoot();
	}

	/**
	 * @method
	 * doubles the power of the cue
	 * @returns {void}
	 */
	increasePower() {
		this.maxPower = DefaultDiameter * 2.5;
	}

	/**
	 * @method
	 * resets the power of the cue
	 * @returns {void}
	 */
	resetPower() {
		this.maxPower = DefaultDiameter * 1.25;
	}

	/**
	 * @method
	 * doubles the size of the cue
	 * @returns {void}
	 */
	increaseSize() {
		if (this.sizeEnlarged == true) return;

		Body.scale(this.ball.body, 2, 2);
		this.sizeEnlarged = true;
	}

	/**
	 * @method
	 * resets the size of the cue
	 * @returns {void}
	 */
	resetSize() {
		if (this.sizeEnlarged == false) return;

		Body.scale(this.ball.body, 0.5, 0.5);
		this.sizeEnlarged = false;
	}
}
