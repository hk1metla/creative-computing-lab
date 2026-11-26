class Ball {
	/**
	 * It makes a ball with the position x,y with the color r,g,b
	 * @param {number} x it is the x position of the ball
	 * @param {number} y it is the y position of the ball
	 * @param {number} r it is the red of the rgb of the color
	 * @param {number} g it is the green of the rgb of the color
	 * @param {number} b it is the blue of the rgb of the color
	 * @param {string} label it is the associated label for the ball
	 * @param {number} number it is the number displayed on the ball
	 */
	constructor(x, y, r = 255, g = 0, b = 0, _label = "RED_BALL") {
		/**@type {number} */
		this.defaultX = x;
		/**@type {number} */
		this.defaultY = y;

		/**@type {Matter.Body} */
		this.body = Bodies.circle(x, y, DefaultDiameter / 2, {
			restitution: 1,
			friction: 0.3625,
			mass: DefaultDiameter / 10,
			label: _label,
		});

		/**@type {p5.Color} */
		this.color = color(r, g, b);

		/** @type {boolean} variable to check if the ball is curently in the world*/
		this.inWorld = false;

		this.addToWorld();
	}

	/**
	 * displays the ball accurate to its position in the world
	 *
	 * @returns {void}
	 */
	display() {
		if (this.inWorld == false) return;

		push();
		fill(this.color);
		circle(
			this.body.position.x,
			this.body.position.y,
			this.body.circleRadius * 2
		);
		// Draw the number on the ball
		fill(255); // White text for contrast
		textAlign(CENTER, CENTER);
		textSize(this.body.circleRadius * 0.8); // Adjust text size relative to ball size
		text(
			this.number,
			this.body.position.x,
			this.body.position.y
		);
		
		pop();
	}

	/**
	 * adds the body to the world
	 *
	 * @returns {void}
	 */
	addToWorld() {
		if (this.inWorld == true) return;

		Composite.add(engine.world, this.body);
		this.inWorld = true;

		Body.setPosition(this.body, { x: this.defaultX, y: this.defaultY });
		Body.setVelocity(this.body, { x: 0, y: 0 });
	}

	/**
	 * removes the object from the world
	 *
	 * @returns {void}
	 */
	removeFromWorld() {
		if (this.inWorld == false) return;

		Composite.remove(engine.world, this.body);
		this.inWorld = false;
	}
}
