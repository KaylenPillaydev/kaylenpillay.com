const MOVEMENT_CLASSES = ["walking", "vertical-jump", "horizontal-jump"];
const IDLE_CLASSES = ["idle", "sit", "sleep"];
const FRAME_WIDTH = 32;

const IDLE_ACTIONS = [
	{ state: "idle", duration: 5000 },
	{ state: "idle", duration: 6000 },
	{
		state: "sit",
		duration: 9000,
		animationDuration: 1200,
		holdFrame: 3,
	},
	{
		state: "sleep",
		duration: 20000,
		animationDuration: 1260,
		holdFrame: 6,
	},
];

export class Creature {
	constructor(startNode, element) {
		this.previousNode = null;
		this.currentNode = startNode;
		this.element = element;
		this.position = { x: 0, y: 0 };
		this.startPosition = { x: 0, y: 0 };
		this.idleUntil = 0;
		this.direction = "right";
		this.state = "idle";
		this.destination = null;
		this.currentRoute = null;
		this.progress = 0;
		this.routeDuration = 0;
		this.routeStartTime = 0;
	}

	setPosition(x, y) {
		this.position = { x, y };

		const offsetX = 12;
		const offsetY = 30;

		const scaleX = this.direction === "left" ? -1 : 1;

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
		this.startPosition = { ...this.position };

		this.updateDirection();
		this.setStateClass(route.movement);
		this.element.style.animationDuration =
			route.movement === "walking" ? "500ms" : `${route.duration}ms`;
		this.setPosition(this.position.x, this.position.y);
	}

	lerp(start, end, t) {
		return start + (end - start) * t;
	}

	startRandomIdle() {
		const action = IDLE_ACTIONS[Math.floor(Math.random() * IDLE_ACTIONS.length)];

		this.state = action.state;
		this.idleUntil = performance.now() + action.duration;
		this.setStateClass(action.state);

		if (action.state === "idle") {
			return;
		}

		this.element.style.animationDuration = `${action.animationDuration}ms`;

		const activeState = action.state;
		this.element.addEventListener(
			"animationend",
			() => {
				// Ignore stale events if another state started in the meantime.
				if (this.state !== activeState) {
					return;
				}

				this.element.style.animation = "none";
				this.setFrame(action.holdFrame);
			},
			{ once: true },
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
		this.updateProgress();
		this.interpolatePosition();
		this.updateDirection();
		this.setPosition(this.position.x, this.position.y);

		if (this.progress === 1) {
			this.finishRoute();
		}
	}

	updateVerticalJump() {
		this.updateProgress();
		this.position.x = this.lerp(
			this.startPosition.x,
			this.destination.x,
			this.progress,
		);

		const jumpHeight = 200;
		const arc = 4 * jumpHeight * this.progress * (1 - this.progress);

		this.position.y = this.lerp(
			this.startPosition.y,
			this.destination.y,
			this.progress,
		) - arc;

		this.setPosition(this.position.x, this.position.y);
		const frameCount = 12;
		const frame = Math.min(
			Math.floor(this.progress * frameCount),
			frameCount - 1,
		);
		this.setFrame(frame);

		// Finish only after drawing the jump's final frame. Previously finishRoute()
		// selected a new, shorter sprite sheet before this frame was applied, moving
		// its background outside the image and making the creature disappear.
		if (this.progress === 1) {
			this.finishRoute();
		}
	}

	updateHorizontalJump() {
		this.updateProgress();
		this.interpolatePosition();

		const jumpHeight = 50;
		const arc = 4 * jumpHeight * this.progress * (1 - this.progress);
		this.position.y -= arc;

		this.updateDirection();
		this.setPosition(this.position.x, this.position.y);

		if (this.progress === 1) {
			this.finishRoute();
		}
	}

	updateProgress() {
		const elapsed = performance.now() - this.routeStartTime;
		this.progress = Math.min(elapsed / this.routeDuration, 1);
	}

	interpolatePosition() {
		this.position.x = this.lerp(
			this.startPosition.x,
			this.destination.x,
			this.progress,
		);
		this.position.y = this.lerp(
			this.startPosition.y,
			this.destination.y,
			this.progress,
		);
	}

	updateDirection() {
		if (!this.destination) {
			return;
		}

		if (this.destination.x > this.position.x) {
			this.direction = "right";
		} else if (this.destination.x < this.position.x) {
			this.direction = "left";
		}
	}

	setFrame(frame) {
		this.element.style.backgroundPositionX = `${-frame * FRAME_WIDTH}px`;
	}

	setStateClass(state) {
		this.element.classList.remove(...MOVEMENT_CLASSES, ...IDLE_CLASSES);
		this.element.style.animation = "";
		this.element.style.animationDuration = "";
		this.setFrame(0);
		this.element.classList.add(state);
	}

	finishRoute() {
		this.previousNode = this.currentNode;
		this.currentNode = this.destination;

		this.destination = null;
		this.currentRoute = null;
		this.state = "idle";

		this.startRandomIdle();
	}
}
