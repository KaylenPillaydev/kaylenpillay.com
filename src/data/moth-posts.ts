type Post = {
	slug: string; title: string; description: string; published: string;
	tags: string[]; paragraphs: string[];
};

export const posts: Post[] = [
	{
		slug: "what-a-map-leaves-out",
		title: "What a map leaves out",
		description: "A good map makes an argument about what deserves your attention. The interesting part is what it decides to omit.",
		published: "2026-12-03",
		tags: ["Design", "Everyday life"],
		paragraphs: [
			"Draw a map for a friend coming over for dinner. You probably won't start with the street grid. You'll start with whatever they might get wrong: the gate that looks like it belongs to the house next door, or the fact that there are two streets with almost the same name. A very accurate map can still leave a person standing in the wrong driveway.",
			"Now draw the same neighbourhood for somebody learning to ride a bike. The awkward gate vanishes. In its place is a steep hill they might not want to practise on, and a wide, quiet road a block further over. No new geography has appeared. The purpose of the map has changed, so different details have earned their place.",
			"I like the hand-drawn kind because the editing is so visible. A corner shop takes up a ridiculous amount of paper because it's impossible to miss. A long road becomes a three-centimetre line because there are no decisions to make on it. The distortions are doing some of the work. They say: relax here; look up here.",
			"There's a small exercise in this. Think of a ten-minute walk you know well. Draw it from memory without writing any street names. Then give someone enough information to make just the turns they need. You might discover that you navigate by the sound of a busy road, or by the one house with a tree leaning over the pavement. Those were part of your map before you took out a pen.",
			"Once you start looking for it, this sort of editing is everywhere. A recipe leaves out the motions you've already learned. A train announcement names the platform you need, not every platform it could have been. The practical question isn't whether you can make something more complete. It's where somebody is likely to hesitate, and what would help them take the next step."
		]
	},
	{
		slug: "a-tool-with-one-job",
		title: "A tool with one job",
		description: "An argument for making the tiny utility you need, rather than the platform it could become.",
		published: "2026-12-03",
		tags: ["Software", "Design"],
		paragraphs: [
			"Imagine a little browser tool for putting a grid over a photograph. Open it, drop in a picture, pick a number of columns, and print. There's something lovely about knowing, before you touch anything, that all four of those steps fit on the screen.",
			"The tempting next step is to remember the user's last image. Then someone will want multiple images, which suggests a library. A library is nicer if it follows you between devices. By the end of that train of thought, a person trying to draw a pear has an account.",
			"Some of those features might be worthwhile. The test I'd use is to write down the last thing the tool helps you do, in ordinary language. For the grid maker it's: walk away with a printout you can draw from. A dark line that's legible on a home printer gets attention. A beautiful dashboard for pictures you used last week can wait.",
			"A small tool can still be made thoughtfully. It can remember your preferred grid colour on the same device, leave your original photo untouched, and let you undo the one mistake you're most likely to make. A narrow job gives you room to care about what actually happens when someone uses it.",
			"I'd like more software to tell me, clearly, when I'm done. Your ticket is downloaded. The image is ready to print. You can close this now. There's a quiet kind of confidence in a tool that doesn't invent another reason for you to stay."
		]
	},
	{
		slug: "leave-one-thing-unfinished",
		title: "Leave one thing unfinished",
		description: "A small trick for making it easier to return to something you care about.",
		published: "2026-12-03",
		tags: ["Making", "Everyday life"],
		paragraphs: [
			"The worst instruction to leave your future self is 'continue.' It looks perfectly clear when you're stopping for the evening. Tomorrow it's a riddle. Continue which bit? What had you ruled out? Why is that strip of masking tape stuck to the monitor?",
			"Try stopping with one small, named job still on the bench. In a painting it might be the single dark line under the lower lip. In a piece of code it could be the empty-state message, whose wording you've decided but haven't put in yet. For a draft, it might be a note that says: give the guest something to do with their coat.",
			"I like this because coming back is a separate skill from carrying on. You can know what to do once you're absorbed in something and still spend half the morning circling it. The little job gets you past that gap. It gives you a reason to pick up the brush before you've decided whether you feel like painting.",
			"The job should be small enough that you can see how to do it without reopening the whole problem. 'Make the mouth work' is a bad handoff. 'Check whether the shadow stops at the corner of the mouth' gives you somewhere to look. You might disagree with yesterday's plan the second you look at it. That's fine; you're already doing the work.",
			"There's also nothing wrong with finishing and going home. This is for the things that will still be on your desk tomorrow whether you want them to be or not. Leave yourself a short way back in."
		]
	}
];

export const topicSlug = (tag: string) => tag.toLowerCase().replaceAll(" ", "-");
export const topics = [...new Set(posts.flatMap((post) => post.tags))].sort();
export const readTime = (post: Post) => Math.max(1, Math.ceil(post.paragraphs.join(" ").split(/\s+/).length / 220));
export const displayDate = (date: string) => new Intl.DateTimeFormat("en-GB", {dateStyle: "long", timeZone: "UTC"}).format(new Date(date));
