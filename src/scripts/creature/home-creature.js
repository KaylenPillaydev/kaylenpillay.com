import { Creature } from "./creature.js";
import { NavigationNode } from "./navigation-node.js";
import { createHomeGraph } from "./graph.js";

const element = document.querySelector(".creature");
const engine = document.querySelector(".creature-engine");
const nodeMarkers = new Map(
	Array.from(document.querySelectorAll("[data-node]")).map((marker) => [
		marker.dataset.node,
		marker,
	]),
);

function createNode(id) {
	const marker = nodeMarkers.get(id);
	const markerRect = marker.getBoundingClientRect();
	const engineRect = engine.getBoundingClientRect();

	return new NavigationNode(
		id,
		markerRect.left - engineRect.left + markerRect.width / 2,
		markerRect.top - engineRect.top + markerRect.height / 2,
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
	const marker = nodeMarkers.get(node.id);
	const markerRect = marker.getBoundingClientRect();
	const engineRect = engine.getBoundingClientRect();

	node.x = markerRect.left - engineRect.left + markerRect.width / 2;
	node.y = markerRect.top - engineRect.top + markerRect.height / 2;
}

const cat = new Creature(nodes.dev_left, element);

// Update all node positions once
Object.values(nodes).forEach(updateNode);

// Place the cat before starting any route
cat.setPosition(
	nodes.dev_left.x,
	nodes.dev_left.y
);

// Start the first route
function chooseRoute(routes) {
	return routes[Math.floor(Math.random() * routes.length)];
}

cat.followRoute(chooseRoute(graph[cat.currentNode.id]));

function gameLoop(timestamp) {
	cat.update();

	if (!cat.currentRoute && timestamp >= cat.idleUntil) {
		const allRoutes = graph[cat.currentNode.id];
		const forwardRoutes = allRoutes.filter(
			(route) => route.to !== cat.previousNode,
		);
		const availableRoutes = forwardRoutes.length > 0 ? forwardRoutes : allRoutes;

		cat.followRoute(chooseRoute(availableRoutes));
	}

	requestAnimationFrame(gameLoop);
}

gameLoop();

function updateCreatureLayout() {
	const wasMoving = Boolean(cat.currentRoute);
	const progress = cat.progress;

	Object.values(nodes).forEach(updateNode);

	if (wasMoving) {
		cat.startPosition = { x: cat.currentNode.x, y: cat.currentNode.y };
		cat.position = {
			x: cat.lerp(cat.startPosition.x, cat.destination.x, progress),
			y: cat.lerp(cat.startPosition.y, cat.destination.y, progress),
		};
		cat.routeStartTime = performance.now() - progress * cat.routeDuration;
	} else {
		cat.position = { x: cat.currentNode.x, y: cat.currentNode.y };
	}

	cat.setPosition(cat.position.x, cat.position.y);
}

window.addEventListener("resize", updateCreatureLayout);
