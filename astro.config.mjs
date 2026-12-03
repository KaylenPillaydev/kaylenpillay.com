// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://kaylenpillay.com",
  redirects: {
    "/moth/what-a-map-leaves-out": { status: 301, destination: "/moth/" },
    "/moth/a-tool-with-one-job": { status: 301, destination: "/moth/" },
    "/moth/leave-one-thing-unfinished": { status: 301, destination: "/moth/" },
  },
});
