import { creature } from "../creature/creature.js";
import { Node } from "../creature/Node.js";

const element = document.querySelector(".creature");
const engine = document.querySelector(".creature-engine");

if (!element) {
	throw new Error("Creature element not found.");
}

if (!engine) {
	throw new Error("Creature engine not found.");
}

function createNode(id) {
	const marker = document.querySelector(`[data-node="${id}"]`);

	const markerRect = marker.getBoundingClientRect();
	const engineRect = engine.getBoundingClientRect();

    console.log(id, {
		markerLeft: markerRect.left,
		markerTop: markerRect.top,
		engineLeft: engineRect.left,
		engineTop: engineRect.top,
		calculatedX: markerRect.left - engineRect.left,
		calculatedY: markerRect.top - engineRect.top,
	});

	return new Node(
		id,
		markerRect.left - engineRect.left,
		markerRect.top - engineRect.top
    );
}

const nodes = {
	floor_left: createNode("floor_left"),
    floor_author: createNode("floor_author"),
    floor_middle: createNode("floor_middle"),
    floor_dev: createNode("floor_dev"),
    floor_right: createNode("floor_right"),
    author_left: createNode("author_left"),
    author_right: createNode("author_right"),
    dev_left: createNode("dev_left"),
    dev_right: createNode("dev_right"),
};

function updateNode(node) {
	const marker = document.querySelector(
		`[data-node="${node.id}"]`
	);

	if (!marker) {
		throw new Error(
			`Creature node marker not found: ${node.id}`
		);
	}

	const markerRect = marker.getBoundingClientRect();
	const engineRect = engine.getBoundingClientRect();

	node.x =
		markerRect.left -
		engineRect.left +
		markerRect.width / 2;

	node.y =
		markerRect.top -
		engineRect.top +
		markerRect.height / 2;
}

const cat = new creature(
	nodes.dev_left,
	element
);

cat.setDestination(nodes.dev_right)

function gameLoop() {
	cat.update();

	requestAnimationFrame(gameLoop);
}

gameLoop();

cat.setPosition(
	nodes.dev_left.x,
	nodes.dev_left.y
);

function updateCreatureLayout() {
	Object.values(nodes).forEach(updateNode);

	cat.setPosition(
		cat.currentNode.x,
		cat.currentNode.y
	);
}

window.addEventListener(
	"resize",
	updateCreatureLayout
);
