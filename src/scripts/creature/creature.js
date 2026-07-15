export class creature {
	constructor(startNode, element) {
		this.previousNode = null;
		this.currentNode = startNode;
		this.element = element;
		this.savedIdleState = null;
		this.position = { x: 0, y: 0 };
		this.startPosition = { x: 0, y: 0 };
		this.idleUntil = 0;
		this.idleState = null;
		this.direction = "right";
		this.state = "idle";
		this.destination = null;
		this.currentRoute = null;
		this.progress = 0;
	}

	setPosition(x, y) {
		this.position = { x, y };

		const offsetX = 12;
		const offsetY = 30;

		const scaleX =
			this.direction === "left" ? -1 : 1;

		this.element.style.transform =
			`translate(${x - offsetX}px, ${y - offsetY}px) scaleX(${scaleX})`;
	}

	followRoute(route) {
	this.currentRoute = route;
	this.destination = route.to;
	this.state = route.movement;
	this.progress = 0;
	this.routeDuration = route.duration;
	this.routeStartTime = performance.now();

	this.startPosition = {
		x: this.position.x,
		y: this.position.y,
	};

	if (this.destination.x > this.position.x) {
		this.direction = "right";
	} else if (this.destination.x < this.position.x) {
		this.direction = "left";
	}

	// Redraw immediately so the sprite flips before the jump begins.
	this.setPosition(
		this.position.x,
		this.position.y
	);

	this.element.style.animation = "";
	this.element.style.backgroundPositionX = "0px";

	this.element.classList.add(route.movement);

	if (route.movement === "walking") {
	this.element.style.animationDuration = "500ms";
	} else {
	this.element.style.animationDuration =
		`${route.duration}ms`;
	}
	}

	lerp(start, end, t) {
		return start + (end - start) * t;
	}

	startRandomIdle() {
	const idleActions = [
		{
			state: "idle",
			duration: 5000,
		},
		{
			state: "idle",
			duration: 6000,
		},
		{
			state: "sit",
			duration: 9000,
			animationDuration: 1200,
			holdFrame: 3,
		},
		{
			state: "sleep",
			duration: 20000,
			animationDuration: 1800,
			holdFrame: 5,
		},
	];

	const randomIndex = Math.floor(
		Math.random() * idleActions.length
	);

	const action = idleActions[randomIndex];

	this.state = action.state;
	this.idleState = action.state;
	this.idleUntil =
		performance.now() + action.duration;

	this.element.style.backgroundPositionX = "0px";
	this.element.classList.add(action.state);

	if (action.state === "idle") {
		this.element.style.animationDuration = "";
		return;
	}

	this.element.style.animationDuration =
		`${action.animationDuration}ms`;

	const holdFinalPose = () => {
		this.element.style.animation = "none";

		this.element.style.backgroundPositionX =
			`${-action.holdFrame * 32}px`;
	};

	this.element.addEventListener(
		"animationend",
		holdFinalPose,
		{ once: true }
	);
}

	onClick() {

	if (
		this.state !== "idle" &&
		this.state !== "sit" &&
		this.state !== "sleep"
	) {
		return;
	}

	this.savedIdleState = this.state;

	this.element.classList.remove(
		"idle",
		"sit",
		"sleep"
	);

	this.element.classList.add("anger");

	this.element.style.animationDuration = "800ms";

	const finishAnger = () => {

		this.element.classList.remove("anger");

		this.element.classList.add(
			this.savedIdleState
		);

		this.savedIdleState = null;

	};

	this.element.addEventListener(
		"animationend",
		finishAnger,
		{ once: true }
	);
}

	update() {
		if (!this.currentRoute) {
			return;
		}

		switch (this.currentRoute.movement) {
			case "walking":
				this.updateWalking();
				break;

			case "vertical-jump":
				this.updateVerticalJump();
				break;

			case "horizontal-jump":
				this.updateHorizontalJump();
				break;	
		}
	}

	updateWalking() {
	const elapsed =
		performance.now() - this.routeStartTime;

	this.progress = Math.min(
		elapsed / this.routeDuration,
		1
	);

	this.position.x = this.lerp(
		this.startPosition.x,
		this.destination.x,
		this.progress
	);

	this.position.y = this.lerp(
		this.startPosition.y,
		this.destination.y,
		this.progress
	);

	if (this.destination.x > this.startPosition.x) {
		this.direction = "right";
	} else if (this.destination.x < this.startPosition.x) {
		this.direction = "left";
	}

	if (this.progress === 1) {
		this.finishRoute();
	}

	this.setPosition(
		this.position.x,
		this.position.y
	);
}

	updateVerticalJump() {
		const elapsed =
		performance.now() - this.routeStartTime;

		this.progress =
		Math.min(
		elapsed / this.routeDuration,
		1
		);

		this.position.x = this.lerp(
			this.startPosition.x,
			this.destination.x,
			this.progress
		);

		const heightDifference =
	this.startPosition.y -
	this.destination.y;

	const jumpHeight = 200;

	const arc =
		4 * jumpHeight *
		this.progress *
		(1 - this.progress);

	this.position.y =
		this.lerp(
		this.startPosition.y,
		this.destination.y,
		this.progress
		) - arc;

		if (this.progress === 1) {
			this.finishRoute();
		}

		this.setPosition(
			this.position.x,
			this.position.y
		);
		const frameCount = 12;

		const frame = Math.min(
			Math.floor(this.progress * frameCount),
			frameCount - 1
		);

		this.element.style.backgroundPositionX =
			`${-frame * 32}px`;
	}

	updateHorizontalJump() {
	const elapsed =
		performance.now() - this.routeStartTime;

	this.progress = Math.min(
		elapsed / this.routeDuration,
		1
	);

	this.position.x = this.lerp(
		this.startPosition.x,
		this.destination.x,
		this.progress
	);

	const jumpHeight = 50;

	const arc =
		4 *
		jumpHeight *
		this.progress *
		(1 - this.progress);

	this.position.y =
		this.lerp(
			this.startPosition.y,
			this.destination.y,
			this.progress
		) - arc;

	if (this.destination.x > this.startPosition.x) {
		this.direction = "right";
	} else if (this.destination.x < this.startPosition.x) {
		this.direction = "left";
	}

	if (this.progress === 1) {
		this.finishRoute();
	}

	this.setPosition(
		this.position.x,
		this.position.y
	);
}

	finishRoute() {
		this.previousNode = this.currentNode;
		this.currentNode = this.destination;
		
		this.destination = null;
		this.currentRoute = null;
		this.state = "idle";

		this.element.classList.remove("walking");
		this.element.classList.remove("vertical-jump");
		this.element.classList.remove("horizontal-jump");
	
		this.startRandomIdle();
	}
}