import { creature } from "../creature/creature.js";
import { Node } from "../creature/Node.js";
import { createHomeGraph } from "./graph.js";

const element = document.querySelector(".creature");
const engine = document.querySelector(".creature-engine");

function createNode(id) {
	const marker = document.querySelector(
		`[data-node="${id}"]`
	);

	const markerRect = marker.getBoundingClientRect();
	const engineRect = engine.getBoundingClientRect();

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

const graph = createHomeGraph(nodes);

function updateNode(node) {
	const marker = document.querySelector(
		`[data-node="${node.id}"]`
	);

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

element.addEventListener("click", () => {
	cat.onClick();
});	

// Update all node positions once
Object.values(nodes).forEach(updateNode);

// Place the cat before starting any route
cat.setPosition(
	nodes.dev_left.x,
	nodes.dev_left.y
);

// Start the first route
{
	const availableRoutes =
		graph[cat.currentNode.id];

	const randomIndex = Math.floor(
		Math.random() * availableRoutes.length
	);

	const route =
		availableRoutes[randomIndex];

	cat.followRoute(route);
}

function gameLoop() {
	cat.update();

	if (
	!cat.currentRoute &&
	performance.now() >= cat.idleUntil
) {
	if (cat.idleState) {
		cat.element.classList.remove(cat.idleState);
		cat.idleState = null;
	}

	const allRoutes =
		graph[cat.currentNode.id];

	const newRoutes = allRoutes.filter(
		route => route.to !== cat.previousNode
	);

	const availableRoutes =
		newRoutes.length > 0
			? newRoutes
			: allRoutes;

	const randomIndex = Math.floor(
		Math.random() * availableRoutes.length
	);

	const route =
		availableRoutes[randomIndex];

	cat.followRoute(route);
	}

	requestAnimationFrame(gameLoop);
}

gameLoop();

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