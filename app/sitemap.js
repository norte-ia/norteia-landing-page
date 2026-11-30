import { about, site } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  return [{ url: site.url }, { url: about.url }];
}
