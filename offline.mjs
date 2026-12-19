import { readFileSync, writeFileSync } from "node:fs";
const read = (path) => readFileSync("dist/" + path, "utf8");
const html = read("index.html")
  .replace(
    /<script[^>]+src="([^"]+)"[^>]*><\/script>/,
    (_, src) =>
      '<script type="module">' +
      read(src).replace(/<\/script/gi, "<\\/script") +
      "</script>",
  )
  .replace(
    /<link[^>]+href="([^"]+\.css)"[^>]*>/,
    (_, src) => "<style>" + read(src) + "</style>",
  );
writeFileSync("BugMuseum.html", html);
