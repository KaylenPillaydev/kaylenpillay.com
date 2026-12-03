import type { APIRoute } from "astro";
import { posts } from "../data/moth-posts";

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL("https://kaylenpillay.com");
  const pages = [
    { path: "/", image: "/images/kaylen-pillay-portrait.jpg" },
    { path: "/author/" },
    { path: "/dev/" },
    { path: "/moth/" },
    ...posts.map((post) => ({ path: "/moth/" + post.slug + "/", updated: post.published })),
  ];
  const xml = pages.map(({ path, updated, image }: { path: string; updated?: string; image?: string }) =>
    "<url><loc>" + new URL(path, origin).href + "</loc>" + (updated ? "<lastmod>" + updated + "</lastmod>" : "") + (image ? "<image:image><image:loc>" + new URL(image, origin).href + "</image:loc></image:image>" : "") + "</url>"
  ).join("\n");
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' + xml + '\n</urlset>\n', {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
