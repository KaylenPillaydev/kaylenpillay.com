export class creature {
	constructor(startNode, element) {
		this.currentNode = startNode;
		this.element = element;

		this.position = { x: 0, y: 0 };
		this.direction = "right";
		this.state = "idle";
		this.destination = null;
	}

	setPosition(x, y) {
		this.position = { x, y };

		const offsetX = 12;
		const offsetY = 30;

		this.element.style.transform =
			`translate(${x - offsetX}px, ${y - offsetY}px)`;
	}

	setDestination(node) {
		this.destination = node;
		this.state = "walking";

	this.element.classList.add("walking")
	}

	update() {
		if (!this.destination) {
		return;
		}

		const speed = 0.2;

		if (this.position.x < this.destination.x) {
			this.position.x += speed;
			this.direction = "right";
		}

		if (this.position.x > this.destination.x) {
			this.position.x -= speed;
			this.direction = "left";
		}

		this.setPosition(
			this.position.x,
			this.position.y
		);
	}
}