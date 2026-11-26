class Cushion {
	/**@enum {number} */
	static Orientation = { up: 0, down: 1, left: 2, right: 3 };

	/**
	 * creates a new cushion as well as creates it based on its orientation
	 * @param {number} x x-axis of the shape
	 * @param {number} y y-axis of the shape
	 * @param {number} _width width of the shape
	 * @param {number} _height height of the shape
	 * @param {number} orientation this sets the orientation of the Cushion
	 */
	constructor(x, y, _width, _height, orientation) {
		/**@type {number} @readonly*/
		this.angle;
		/**@type {number} @readonly*/
		this.defaultX = x;
		/**@type {number} @readonly*/
		this.defaultY = y;
		/**@type {number} @readonly*/
		this.width = _width;
		/**@type {number} @readonly*/
		this.height = _height;
		/**@type {number} @readonly*/
		this.slope = 0.125;

		/* using transformation rules to convert x, y, length and height to
		 * appropriate values.
		 * transforming by 90 degrees means that width becomes negative height
		 * and height becomes positive width
		 * transforming by 180 degrees means that width becomes negative width
		 * and height becomes negative height
		 * transforming by 270 degrees means that width becomes positive height
		 * and height becomes negative width
		 */
		if (orientation == Cushion.Orientation.up) {
			this.angle = 0;
		} else if (orientation == Cushion.Orientation.down) {
			this.angle = PI;
		} else if (orientation == Cushion.Orientation.left) {
			this.angle = HALF_PI + PI;
			/**@type {number} */
			let temp = this.height;
			this.height = this.width;
			this.width = temp;
		} else if (orientation == Cushion.Orientation.right) {
			this.angle = HALF_PI;
			/**@type {number} */
			let temp = this.height;
			this.height = this.width;
			this.width = temp;
		}

		this.body = Bodies.trapezoid(
			x + _width / 2,
			y + _height / 2,
			this.width,
			this.height,
			this.slope,
			{
				isStatic: true,
				label: "CUSHION",
				restitution: 1,
				angle: this.angle,
			}
		);

		Composite.add(engine.world, this.body);
	}

	display() {
		push();
		/**@type {Collision | null} */
		let collideRecord = Collision.collides(this.body, cue.ball.body);
		if (collideRecord != null) {
			fill(0, 4, 4);
		} else {
			fill(255, 148, 25);
		}
		noStroke();
		beginShape();
		this.body.vertices.forEach(function (item) {
			vertex(item.x, item.y);
		});
		endShape();
		pop();
	}
}
