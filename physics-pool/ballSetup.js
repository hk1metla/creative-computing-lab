class BallManager {
	/**@type {Ball[]} */
	static redBalls = [];
	/**@type {Ball[]} */
	static ColouredBalls = [];
	/**@type {boolean} */
	static previousBallColoured = false;

	constructor() {
		this.MakeColouredBallsAndSetPosition();
		this.MakeRedBallsAndSetPosition();
	}

	/**
	 * displays all the balls
	 * @returns {void}
	 */
	display() {
		for (let index = 0; index < BallManager.redBalls.length; index++) {
			BallManager.redBalls[index].display();
		}

		for (let index = 0; index < BallManager.ColouredBalls.length; index++) {
			BallManager.ColouredBalls[index].display();
		}
	}

	/**
	 * checks if the balls should be removed if they enter a hole
	 * @returns {void}
	 */
	update() {
		// update for red balls
		for (let i = 0; i < BallManager.redBalls.length; i++) {
			const e = BallManager.redBalls[i];
			if (e.inWorld == false) {
				continue;
			}

			for (let j = 0; j < PoolTable.HoleLocation.length; j++) {
				const hole = PoolTable.HoleLocation[j];
				if (
					dist(
						e.body.position.x,
						e.body.position.y,
						hole.x,
						hole.y
					) <=
					DefaultDiameter * 0.75
				) {
					ScoreValue.innerHTML = Number(ScoreValue.innerHTML) + 1;
					BallManager.previousBallColoured = false;
					e.removeFromWorld();
					break;
				}
			}
		}

		// update for coloured balls
		for (let i = 0; i < BallManager.ColouredBalls.length; i++) {
			const e = BallManager.ColouredBalls[i];

			for (let j = 0; j < PoolTable.HoleLocation.length; j++) {
				const hole = PoolTable.HoleLocation[j];
				if (
					dist(
						e.body.position.x,
						e.body.position.y,
						hole.x,
						hole.y
					) <=
					DefaultDiameter * 0.75
				) {
					if (BallManager.previousBallColoured == false) {
						BallManager.previousBallColoured = true;
						ScoreValue.innerHTML =
							Number(ScoreValue.innerHTML) + i + 2;
					} else {
						alert("previous ball was coloured, invalid move.");
					}
					e.removeFromWorld();
					e.addToWorld();
					break;
				}
			}
		}
	}

	/**
	 * sets the position of all the balls to their default values
	 * @returns {void}
	 */
	setAllBallPositionsDefault() {
		BallManager.previousBallColoured = false;
		//set the position of the colored balls
		for (let i = 0; i < BallManager.ColouredBalls.length; i++) {
			const e = BallManager.ColouredBalls[i];
			if (e.inWorld == false) {
				e.addToWorld();
			} else {
				Body.setPosition(e.body, { x: e.defaultX, y: e.defaultY });
			}
			Body.setVelocity(e.body, { x: 0, y: 0 });
		}

		//set the position of the red balls
		for (let i = 0; i < BallManager.redBalls.length; i++) {
			const e = BallManager.redBalls[i];
			if (e.inWorld == false) {
				e.addToWorld();
			} else {
				Body.setPosition(e.body, { x: e.defaultX, y: e.defaultY });
			}
			Body.setVelocity(e.body, { x: 0, y: 0 });
		}
	}

	/**
	 * Sets the position of all red balls to a random position within the canvas bounds.
	 * Also sets the velocity of all red balls to zero.
	 * Does not affect the position of colored balls.
	 * sets the velocity of all colored balls into zero.
	 * @return {void}
	 */
	setRedBallRandom() {
		BallManager.previousBallColoured = false;
		for (let i = 0; i < BallManager.redBalls.length; i++) {
			const e = BallManager.redBalls[i];
			if (e.inWorld == false) {
				e.addToWorld();
			}
			Body.setPosition(e.body, {
				x: random(
					DefaultDiameter * 3,
					DefaultCanvastWidth - DefaultDiameter * 3
				),
				y: random(
					DefaultDiameter * 3,
					DefaultCanvasHeight - DefaultDiameter * 3
				),
			});
			Body.setVelocity(e.body, { x: 0, y: 0 });
		}

		for (let i = 0; i < BallManager.ColouredBalls.length; i++) {
			const e = BallManager.ColouredBalls[i];
			if (e.inWorld == false) continue;

			Body.setVelocity(e.body, { x: 0, y: 0 });
		}
	}

	/**
	 * Sets the position of all balls to a random position within the canvas bounds.
	 * Also sets the velocity of all balls to zero.
	 * @return {void}
	 */
	setAllBallRandom() {
		BallManager.previousBallColoured = false;
		for (let i = 0; i < BallManager.redBalls.length; i++) {
			const e = BallManager.redBalls[i];
			if (e.inWorld == false) {
				e.addToWorld();
			}
			Body.setPosition(e.body, {
				x: random(
					DefaultDiameter * 3,
					DefaultCanvastWidth - DefaultDiameter * 3
				),
				y: random(
					DefaultDiameter * 3,
					DefaultCanvasHeight - DefaultDiameter * 3
				),
			});
			Body.setVelocity(e.body, { x: 0, y: 0 });
		}

		for (let i = 0; i < BallManager.ColouredBalls.length; i++) {
			const e = BallManager.ColouredBalls[i];
			if (e.inWorld == false) {
				e.addToWorld();
			}
			Body.setPosition(e.body, {
				x: random(
					DefaultDiameter * 3,
					DefaultCanvastWidth - DefaultDiameter * 3
				),
				y: random(
					DefaultDiameter * 3,
					DefaultCanvasHeight - DefaultDiameter * 3
				),
			});
			Body.setVelocity(e.body, { x: 0, y: 0 });
		}
	}

	/**
	 * sets all the coloured balls to their default positions
	 * and adds them to the world
	 * @return {void}
	 */
	MakeColouredBallsAndSetPosition() {
		const colouredBallData = [
			{
				x: DefaultCanvastWidth / 4,
				y: DefaultCanvasHeight / 2 + DefaultCanvastWidth / 12,
				color: [239, 238, 104],
				label: "YELLOW_BALL",
				number: 1
			},
			{
				x: DefaultCanvastWidth / 4,
				y: DefaultCanvasHeight / 2 - DefaultCanvastWidth / 12,
				color: [32, 65, 12],
				label: "GREEN_BALL",
				number: 2
			},
			{
				x: DefaultCanvastWidth / 4,
				y: DefaultCanvasHeight / 2,
				color: [191, 130, 85],
				label: "BROWN_BALL",
				number: 3
			},
			{
				x: DefaultCanvastWidth / 2,
				y: DefaultCanvasHeight / 2,
				color: [45, 32, 236],
				label: "BLUE_BALL",
				number: 4
			},
			{
				x: (DefaultCanvastWidth * 2.75) / 4,
				y: DefaultCanvasHeight / 2,
				color: [217, 139, 181],
				label: "PINK_BALL",
				number: 5
			},
			{
				x: (DefaultCanvastWidth * 3.625) / 4,
				y: DefaultCanvasHeight / 2,
				color: [25, 25, 25],
				label: "BLACK_BALL",
				number: 6
			},
		];

		for (const ball of colouredBallData) {
			BallManager.ColouredBalls.push(
				new Ball(ball.x, ball.y, ...ball.color, ball.label, ball.number)
			);
		}
	}

	/**
	 * sets all the red balls to their default positions
	 * and adds them to the world
	 * @return {void}
	 */
	MakeRedBallsAndSetPosition() {
		const redBallData = [
			{
				x: (DefaultCanvastWidth * 2.875) / 4,
				y: DefaultCanvasHeight / 2,
				number: 1
			},
			{
				x: (DefaultCanvastWidth * 2.875) / 4 + DefaultDiameter,
				y: DefaultCanvasHeight / 2 - DefaultDiameter / 2,
				number: 2
			},
			{
				x: (DefaultCanvastWidth * 2.875) / 4 + DefaultDiameter,
				y: DefaultCanvasHeight / 2 + DefaultDiameter / 2,
				number: 3
			},
			{
				x: (DefaultCanvastWidth * 2.875) / 4 + DefaultDiameter * 2,
				y: DefaultCanvasHeight / 2 - DefaultDiameter,
				number: 4
			},
			{
				x: (DefaultCanvastWidth * 2.875) / 4 + DefaultDiameter * 2,
				y: DefaultCanvasHeight / 2,
				number: 5
			},
			{
				x: (DefaultCanvastWidth * 2.875) / 4 + DefaultDiameter * 2,
				y: DefaultCanvasHeight / 2 + DefaultDiameter,
				number: 6
			},
			{
				x: (DefaultCanvastWidth * 2.875) / 4 + DefaultDiameter * 3,
				y: DefaultCanvasHeight / 2 - DefaultDiameter * 1.5,
				number: 7
			},
			{
				x: (DefaultCanvastWidth * 2.875) / 4 + DefaultDiameter * 3,
				y: DefaultCanvasHeight / 2 - DefaultDiameter / 2,
				number: 8
			},
			{
				x: (DefaultCanvastWidth * 2.875) / 4 + DefaultDiameter * 3,
				y: DefaultCanvasHeight / 2 + DefaultDiameter / 2,
				number: 9
			},
			{
				x: (DefaultCanvastWidth * 2.875) / 4 + DefaultDiameter * 3,
				y: DefaultCanvasHeight / 2 + DefaultDiameter * 1.5,
				number: 10
			},
			{
				x: (DefaultCanvastWidth * 2.875) / 4 + DefaultDiameter * 4,
				y: DefaultCanvasHeight / 2 - DefaultDiameter * 2,
				number: 11
			},
			{
				x: (DefaultCanvastWidth * 2.875) / 4 + DefaultDiameter * 4,
				y: DefaultCanvasHeight / 2 - DefaultDiameter,
				number: 12
			},
			{
				x: (DefaultCanvastWidth * 2.875) / 4 + DefaultDiameter * 4,
				y: DefaultCanvasHeight / 2,
				number: 13
			},
			{
				x: (DefaultCanvastWidth * 2.875) / 4 + DefaultDiameter * 4,
				y: DefaultCanvasHeight / 2 + DefaultDiameter,
				number: 14
			},
			{
				x: (DefaultCanvastWidth * 2.875) / 4 + DefaultDiameter * 4,
				y: DefaultCanvasHeight / 2 + DefaultDiameter * 2,
				number: 15
			}
		];
		for (const ball of redBallData) {
			BallManager.redBalls.push(
				new Ball(ball.x, ball.y, 255, 0, 0, "RED_BALL", ball.number)
			);
		}
	}

}
