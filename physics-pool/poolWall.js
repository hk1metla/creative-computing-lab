class Wall {
	constructor(x, y, _width, _height) {
		this.width = _width;
		this.height = _height;

		this.body = Bodies.rectangle(
			x + _width / 2,
			y + _height / 2,
			_width,
			_height,
			{
				isStatic: true,
				restitution: 0.2,
				label: "POOLTABLE_WALL",
			}
		);

		this.x = () => {
			return this.body.position.x - this.width / 2;
		};

		this.y = () => {
			return this.body.position.y - this.height / 2;
		};

		// Black color for the wall
		this.color = color(0, 0, 0);

		Composite.add(engine.world, this.body);
	}

	display() {
		push();
		fill(this.color);
		strokeWeight(0);
		rect(this.x(), this.y(), this.width, this.height);

		// Add silver stars on the wall
		fill(192, 192, 192); // Silver color
		const starSize = this.width / 20; // Adjust star size relative to wall width

		// Top-center star
		ellipse(this.x() + this.width / 2, this.y(), starSize, starSize);

		// Bottom-center star
		ellipse(
			this.x() + this.width / 2,
			this.y() + this.height,
			starSize,
			starSize
		);

		// Left-center star
		ellipse(this.x(), this.y() + this.height / 2, starSize, starSize);

		// Right-center star
		ellipse(
			this.x() + this.width,
			this.y() + this.height / 2,
			starSize,
			starSize
		);

		pop();
	}
}
