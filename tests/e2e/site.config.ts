import { defineSite } from "./standards/site.ts";

export default defineSite({
  name: "Knots",
  dir: "build/client",
  base: "/knots/",
  // No analytics and no cookie bar yet: the cookie bar checks are skipped.
  analytics: false,
});
