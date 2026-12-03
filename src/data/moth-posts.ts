type Source = { label: string; url: string };
type Recipe = {
	title: string; yield: string; ingredients: string[]; steps: string[];
	credit: Source; creditNote: string; storage?: { text: string; source: Source };
};
type Post = {
	slug: string; title: string; description: string; published: string;
	tags: string[]; place: string; paragraphs: { text: string; source?: Source }[];
	recipe: Recipe;
};

export const posts: Post[] = [
	{
		slug: "japanese-onigiri",
		title: "Onigiri: Japan’s lunch to carry",
		description: "From bamboo-leaf bundles to convenience-store shelves, Japan’s rice ball keeps finding new ways to travel. Make a classic version with pickled plum and nori.",
		published: "2026-12-03",
		tags: ["Japan", "East Asia", "Food", "Rice"],
		place: "Japan",
		paragraphs: [
			{
				text: "A ball of rice is a small piece of engineering. A bowl needs somewhere to sit. A ball can go in a lunchbox, come out at a train station, and be eaten with one hand. Shaping the rice changes where lunch can happen."
			},
			{
				text: "It’s hard to point to a first onigiri. Web Japan traces written descriptions back to the eighth century and describes an older travel habit: wrapping the rice in leaves such as bamboo. The travel part seems more important than the familiar triangle. Round shapes are common too, and an oblong shape called tawara takes its name from a straw rice bale.",
				source: { label: "Web Japan: onigiri history and shapes", url: "https://web-japan.org/trends/11_food/jfd202312_onigiri.html" }
			},
			{
				text: "What goes around the rice can tell you where you are. In the Oki Islands of Shimane Prefecture, people make bakudan onigiri: a large round rice ball covered in iwanori, a seaweed gathered from rocks in winter. Japan’s agriculture ministry describes it as something children eat for a snack and families pack for lunch, not just something visitors try. There, the seaweed is the point: the rice ball often has no filling at all.",
				source: { label: "Japan’s Ministry of Agriculture: Oki’s bakudan onigiri", url: "https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/1681/index.html" }
			},
			{
				text: "Today the same idea works in a homemade bento and on a convenience-store shelf. Shops can put a new filling in the middle without making anyone learn a new way to eat lunch. The version below keeps to umeboshi, a salty, sharply sour pickled plum. You only need a little: the rice is there to soften the bite, not bury it.",
				source: { label: "Web Japan: onigiri in shops and at home", url: "https://web-japan.org/trends/11_food/jfd202312_onigiri.html" }
			}
		],
		recipe: {
			title: "Umeboshi onigiri",
			yield: "Makes 4",
			ingredients: [
				"360 g freshly cooked Japanese short-grain rice (cooked weight)",
				"2 medium umeboshi (Japanese salt-pickled plums), pitted",
				"1 sheet plain roasted nori, cut into 4 strips",
				"Fine salt, a small pinch for shaping",
				"Water for dampening your hands"
			],
			steps: [
				"Cook the rice according to its packet instructions. Let it stand until it is cool enough to handle but still warm, then weigh out four 90 g portions. Divide the pitted plums into four pieces.",
				"Dampen clean hands and rub a few grains of salt over your palms. Flatten about half of one rice portion in your palm, set a piece of plum in the middle, and cover it with the rest of that portion.",
				"Cup and turn the rice, pressing just firmly enough to seal it and hold a triangle or round shape. Wet your hands again if the rice sticks. Repeat with the remaining three portions.",
				"Wrap each rice ball with a strip of nori just before eating if you want the seaweed to stay crisp."
			],
			credit: { label: "Japan’s Ministry of Agriculture, Forestry and Fisheries: Onigiri", url: "https://www.maff.go.jp/e/policies/market/japan-cuisine/japan/7/index.html" },
			creditNote: "Adapted from the ministry’s hand-shaped onigiri recipe. This version uses umeboshi alone, leaving out the salmon, seasoned bonito, and radish.",
			storage: {
				text: "Best eaten fresh. If saving cooked rice balls for later, chill them promptly, ideally within an hour, and eat them within 24 hours of refrigeration.",
				source: { label: "UK Food Standards Agency: cooked-rice guidance", url: "https://www.gov.uk/government/publications/home-food-fact-checker/home-food-fact-checker" }
			}
		}
	}
];

export const topicSlug = (tag: string) => tag.toLowerCase().replaceAll(" ", "-");
export const topics = [...new Set(posts.flatMap((post) => post.tags))].sort();
export const readTime = (post: Post) => Math.max(1, Math.ceil(post.paragraphs.map(({ text }) => text).join(" ").split(/\s+/).length / 220));
export const displayDate = (date: string) => new Intl.DateTimeFormat("en-GB", {dateStyle: "long", timeZone: "UTC"}).format(new Date(date));
