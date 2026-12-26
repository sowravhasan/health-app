import { pages } from "../lib/catalog.mjs";
import { articles } from "../lib/guides.mjs";
import { site } from "../lib/data.mjs";
import { writeFileSync as write } from "node:fs";
const paths = pages.map((p) => p.path);
if (new Set(paths).size !== paths.length) throw Error("Duplicate route");
write(
  "public/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => "  <url><loc>" + site + p + "</loc></url>").join("\n") +
    "\n</urlset>\n",
);
write(
  "public/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " +
    site +
    "/sitemap.xml\n\nUser-agent: SemrushBot\nUser-agent: AhrefsBot\nUser-agent: MJ12bot\nDisallow: /\n",
);
const redirects = paths.flatMap((p) => [
  p + "index.html " + p + " 301!",
  ...(p === "/" ? [] : [p.slice(0, -1) + ".html " + p + " 301!"]),
]);
write(
  "public/_redirects",
  [
    ...redirects,
    ...[
      "bmi",
      "calculator",
      "bmi-calculator",
      "body-mass-index",
      "health-calculator",
      "weight-calculator",
      "index",
    ].map((x) => "/" + x + " / 301"),
    "/sitemap /sitemap.xml 301",
    "/robots /robots.txt 301",
  ].join("\n") + "\n",
);
write(
  "public/rss.xml",
  '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Health Calculator Pro</title><link>' +
    site +
    "/blog/</link><description>Health guides</description>" +
    articles
      .map(
        (a) =>
          "<item><title><![CDATA[" +
          a.name +
          "]]></title><link>" +
          site +
          a.path +
          "</link><guid>" +
          site +
          a.path +
          "</guid></item>",
      )
      .join("") +
    "</channel></rss>",
);
