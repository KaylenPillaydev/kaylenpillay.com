export function createHomeGraph(nodes) {
	const graph = {
		floor_left: [
			{
				from: nodes.floor_left,
				to: nodes.floor_author,
				duration: 6000,
                movement: "walking",
				allowPauses: true,
				weight: 1,
			},
		],

		floor_author: [
			{
				from: nodes.floor_author,
				to: nodes.floor_left,
				movement: "walking",
                duration: 6000,
				allowPauses: true,
				weight: 1,
			},
			{
				from: nodes.floor_author,
				to: nodes.floor_middle,
                duration: 6000,
				movement: "walking",
				allowPauses: true,
				weight: 1,
			},
			{
				from: nodes.floor_author,
				to: nodes.author_left,
                duration: 2000,
				movement: "vertical-jump",
				allowPauses: false,
				weight: 1,
			},
		],

		floor_middle: [
			{
				from: nodes.floor_middle,
				to: nodes.floor_author,
                duration: 6000,
				movement: "walking",
				allowPauses: true,
				weight: 1,
			},
			{
				from: nodes.floor_middle,
				to: nodes.floor_dev,
                duration: 6000,
				movement: "walking",
				allowPauses: true,
				weight: 1,
			},
		],

		floor_dev: [
			{
				from: nodes.floor_dev,
				to: nodes.floor_middle,
                duration: 6000,
				movement: "walking",
				allowPauses: true,
				weight: 1,
			},
			{
				from: nodes.floor_dev,
				to: nodes.floor_right,
                duration: 6000,
				movement: "walking",
				allowPauses: true,
				weight: 1,
			},
			{
				from: nodes.floor_dev,
				to: nodes.dev_right,
                duration: 2000,
				movement: "vertical-jump",
				allowPauses: false,
				weight: 1,
			},
		],

		floor_right: [
			{
				from: nodes.floor_right,
				to: nodes.floor_dev,
                duration: 6000,
				movement: "walking",
				allowPauses: true,
				weight: 1,
			},
		],

		author_left: [
			{
				from: nodes.author_left,
				to: nodes.author_right,
				duration: 6000,
                movement: "walking",
				allowPauses: true,
				weight: 1,
			},
			{
				from: nodes.author_left,
				to: nodes.floor_author,
				duration: 2000,
                movement: "vertical-jump",
				allowPauses: false,
				weight: 1,
			},
		],

		author_right: [
			{
				from: nodes.author_right,
				to: nodes.author_left,
				duration: 6000,
                movement: "walking",
				allowPauses: true,
				weight: 1,
			},
			{
				from: nodes.author_right,
				to: nodes.dev_left,
				duration: 1000,
                movement: "horizontal-jump",
				allowPauses: false,
				weight: 1,
			},
		],

		dev_left: [
			{
				from: nodes.dev_left,
				to: nodes.dev_right,
				duration: 6000,
                movement: "walking",
				allowPauses: true,
				weight: 1,
			},
			{
				from: nodes.dev_left,
				to: nodes.author_right,
				duration: 1000,
                movement: "horizontal-jump",
				allowPauses: false,
				weight: 1,
			},
		],

		dev_right: [
			{
				from: nodes.dev_right,
				to: nodes.dev_left,
				duration: 6000,
                movement: "walking",
				allowPauses: true,
				weight: 1,
			},
			{
				from: nodes.dev_right,
				to: nodes.floor_dev,
				duration: 2000,
                movement: "vertical-jump",
				allowPauses: false,
				weight: 1,
			},
		],
	};

	return graph;
}