class PoolTable {
	// static variables
	/**@type {number} */
	static HoleOffset = DefaultDiameter * 1.3;
	/**@type {{x: number, y: number, radius: number}} */
	static dLocation = {
		x: DefaultCanvastWidth / 4,
		y: DefaultCanvasHeight / 2,
		radius: DefaultCanvastWidth / 6,
	};

	/** @type {{x: number, y: number}[]} */
	static HoleLocation = [
		{ x: PoolTable.HoleOffset, y: PoolTable.HoleOffset },
		{ x: DefaultCanvastWidth / 2, y: PoolTable.HoleOffset },
		{
			x: DefaultCanvastWidth - PoolTable.HoleOffset,
			y: PoolTable.HoleOffset,
		},
		{
			x: PoolTable.HoleOffset,
			y: DefaultCanvasHeight - PoolTable.HoleOffset,
		},
		{
			x: DefaultCanvastWidth / 2,
			y: DefaultCanvasHeight - PoolTable.HoleOffset,
		},
		{
			x: DefaultCanvastWidth - PoolTable.HoleOffset,
			y: DefaultCanvasHeight - PoolTable.HoleOffset,
		},
	];

	constructor() {
		this.walls = [];
		this.setWalls();

		this.cushions = [];
		this.setCushions();
	}

	display() {
		push();
		// draw green background
		push();
		fill(0, 0, 255);
		rect(0, 0, width, height);
		pop();

		// draw cross to show where to place the coloured balls
		// cross for blue ball
		this.drawCross(DefaultCanvastWidth / 2, DefaultCanvasHeight / 2);
		// cross for pink ball
		this.drawCross(
			(DefaultCanvastWidth * 2.75) / 4,
			DefaultCanvasHeight / 2
		);
		// cross for black ball
		this.drawCross(
			(DefaultCanvastWidth * 3.625) / 4,
			DefaultCanvasHeight / 2
		);

		// draw the d zone
		push();
		noFill();
		stroke(184, 224, 172);
		strokeWeight(width / 240);
		line(width / 4, 0, width / 4, height);
		arc(
			PoolTable.dLocation.x,
			PoolTable.dLocation.y,
			PoolTable.dLocation.radius,
			PoolTable.dLocation.radius,
			HALF_PI,
			PI + HALF_PI,
			PIE
		);
		pop();

		// draw the cushions
		for (let index = 0; index < this.cushions.length; index++) {
			const e = this.cushions[index];
			e.display();
		}

		// draw the walls
		for (let index = 0; index < this.walls.length; index++) {
			const e = this.walls[index];
			e.display();
		}

		// draw all the decorations around the holes
		push();
		fill(181, 156, 49);
		strokeWeight(0);
		// draw decoration around

		// 1st hole
		rect(0, 0, DefaultDiameter * 2, DefaultDiameter);
		rect(0, 0, DefaultDiameter, DefaultDiameter * 2);

		// 2nd hole
		rect(
			width / 2 - DefaultDiameter / 2,
			0,
			DefaultDiameter,
			DefaultDiameter
		);

		// 3rd hole
		rect(
			width - DefaultDiameter * 2,
			0,
			DefaultDiameter * 2,
			DefaultDiameter
		);
		rect(width - DefaultDiameter, 0, DefaultDiameter, DefaultDiameter * 2);

		// 4th hole
		rect(0, height - DefaultDiameter, DefaultDiameter * 2, DefaultDiameter);
		rect(0, height, DefaultDiameter, -DefaultDiameter * 2);

		// 5th hole
		rect(
			width / 2 - DefaultDiameter / 2,
			height - DefaultDiameter,
			DefaultDiameter,
			DefaultDiameter
		);

		// 6th hole
		rect(
			width - DefaultDiameter * 2,
			height - DefaultDiameter,
			DefaultDiameter * 2,
			DefaultDiameter
		);
		rect(
			width - DefaultDiameter,
			height,
			DefaultDiameter,
			-DefaultDiameter * 2
		);
		pop();

		// draw all the holes
		push();
		fill(0, 0, 8);
		for (let index = 0; index < PoolTable.HoleLocation.length; index++) {
			const e = PoolTable.HoleLocation[index];
			circle(e.x, e.y, DefaultDiameter * 1.5);
		}
		pop();
		pop();
	}

	/**
	 * @method
	 * makes a cross depending on the
	 * @param {number} x the x-axis of the point
	 * @param {number} y the y-axis of the point
	 * @param {number} scale tells the scale of the cross
	 * @returns {void}
	 */
	drawCross(x, y, scale = 0.5) {
		push();
		translate(x, y);
		rotate(QUARTER_PI);
		fill(184, 224, 172);
		noStroke();
		// horizontal bar
		rect(
			-(DefaultDiameter * scale) / 2,
			-(DefaultDiameter * scale) / 16,
			DefaultDiameter * scale,
			(DefaultDiameter * scale) / 8
		);
		// vertical bar
		rect(
			-(DefaultDiameter * scale) / 16,
			-(DefaultDiameter * scale) / 2,
			(DefaultDiameter * scale) / 8,
			DefaultDiameter * scale
		);
		pop();
	}

	/**
	 * method is called in the constructor
	 *
	 * this is used to set value for the walls
	 * @returns {void}
	 */
	setWalls() {
		// height of the top and bottom walls have
		const WallPosition = [
			{
				x: 0,
				y: -DefaultDiameter,
				_width: DefaultCanvastWidth,
				_height: DefaultDiameter * 2,
			},
			{
				x: -DefaultDiameter,
				y: DefaultDiameter,
				_width: DefaultDiameter * 2,
				_height: height - DefaultDiameter * 2,
			},
			{
				x: 0,
				y: height - DefaultDiameter,
				_width: DefaultCanvastWidth,
				_height: DefaultDiameter * 2,
			},
			{
				x: DefaultCanvastWidth - DefaultDiameter,
				y: DefaultDiameter,
				_width: DefaultDiameter * 2,
				_height: height - DefaultDiameter * 2,
			},
		];

		for (let index = 0; index < WallPosition.length; index++) {
			const e = WallPosition[index];
			this.walls.push(new Wall(e.x, e.y, e._width, e._height));
		}
	}

	/**
	 * method is called in the constructor
	 *
	 * this is used to set value for the Cushions
	 * @returns {void}
	 */
	setCushions() {
		// top left cushion
		this.cushions.push(
			new Cushion(
				DefaultDiameter * 2,
				DefaultDiameter,
				DefaultCanvastWidth / 2 - DefaultDiameter * 2.5,
				DefaultDiameter,
				Cushion.Orientation.down
			)
		);

		// top right cushion
		this.cushions.push(
			new Cushion(
				DefaultCanvastWidth / 2 + DefaultDiameter / 2,
				DefaultDiameter,
				DefaultCanvastWidth / 2 - DefaultDiameter * 2.5,
				DefaultDiameter,
				Cushion.Orientation.down
			)
		);

		// bottom left cushion
		this.cushions.push(
			new Cushion(
				DefaultDiameter * 2,
				DefaultCanvasHeight - DefaultDiameter * 2,
				DefaultCanvastWidth / 2 - DefaultDiameter * 2.5,
				DefaultDiameter,
				Cushion.Orientation.up
			)
		);

		// bottom right cushion
		this.cushions.push(
			new Cushion(
				DefaultCanvastWidth / 2 + DefaultDiameter / 2,
				DefaultCanvasHeight - DefaultDiameter * 2,
				DefaultCanvastWidth / 2 - DefaultDiameter * 2.5,
				DefaultDiameter,
				Cushion.Orientation.up
			)
		);

		// left cushion it moves towards the right
		this.cushions.push(
			new Cushion(
				DefaultDiameter,
				DefaultDiameter * 2,
				DefaultDiameter,
				DefaultCanvasHeight - DefaultDiameter * 4,
				Cushion.Orientation.right
			)
		);

		// right cushion it moves towards the left
		this.cushions.push(
			new Cushion(
				DefaultCanvastWidth - DefaultDiameter * 2,
				DefaultDiameter * 2,
				DefaultDiameter,
				DefaultCanvasHeight - DefaultDiameter * 4,
				Cushion.Orientation.left
			)
		);
	}
}
