import { Creature } from "./creature.js";
import { NavigationNode } from "./navigation-node.js";
import { createHomeGraph } from "./graph.js";

const DESKTOP_ENVIRONMENT = window.matchMedia(
	"(min-width: 1024px) and (hover: hover) and (pointer: fine)",
);
const INITIAL_DEVICE_PIXEL_RATIO = window.devicePixelRatio;
const ZOOM_TOLERANCE = 0.01;
const WINDOW_SCALE_TOLERANCE = 0.05;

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
let animationFrameId = null;
let isRunning = false;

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
	if (!isRunning) {
		return;
	}

	cat.update();

	if (!cat.currentRoute && timestamp >= cat.idleUntil) {
		const allRoutes = graph[cat.currentNode.id];
		const forwardRoutes = allRoutes.filter(
			(route) => route.to !== cat.previousNode,
		);
		const availableRoutes = forwardRoutes.length > 0 ? forwardRoutes : allRoutes;

		cat.followRoute(chooseRoute(availableRoutes));
	}

	animationFrameId = requestAnimationFrame(gameLoop);
}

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

function isAtInitialZoom() {
	const browserZoomIsUnchanged =
		Math.abs(window.devicePixelRatio - INITIAL_DEVICE_PIXEL_RATIO) <
		ZOOM_TOLERANCE;
	const windowScale = window.outerWidth / window.innerWidth;
	const browserZoomLooksReset =
		Number.isFinite(windowScale) &&
		Math.abs(windowScale - 1) < WINDOW_SCALE_TOLERANCE;
	const pageZoomIsReset =
		!window.visualViewport ||
		Math.abs(window.visualViewport.scale - 1) < ZOOM_TOLERANCE;

	return browserZoomIsUnchanged && browserZoomLooksReset && pageZoomIsReset;
}

function startCreature() {
	if (isRunning) {
		updateCreatureLayout();
		return;
	}

	updateCreatureLayout();

	if (cat.currentRoute) {
		cat.routeStartTime =
			performance.now() - cat.progress * cat.routeDuration;
	}

	engine.dataset.enabled = "true";
	isRunning = true;
	animationFrameId = requestAnimationFrame(gameLoop);
}

function stopCreature() {
	engine.dataset.enabled = "false";
	isRunning = false;

	if (animationFrameId !== null) {
		cancelAnimationFrame(animationFrameId);
		animationFrameId = null;
	}
}

function syncCreatureAvailability() {
	if (DESKTOP_ENVIRONMENT.matches && isAtInitialZoom()) {
		startCreature();
	} else {
		stopCreature();
	}
}

window.addEventListener("resize", syncCreatureAvailability);
window.visualViewport?.addEventListener("resize", syncCreatureAvailability);
DESKTOP_ENVIRONMENT.addEventListener("change", syncCreatureAvailability);

syncCreatureAvailability();
