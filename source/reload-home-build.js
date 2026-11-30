const fs = require("node:fs");
const path = require("node:path");

const reloadHome = fs.readFileSync(path.join(__dirname, "reload-home.js"), "utf8");

function useLatestOnReload(page) {
  // The archives preserve several generations of the previous reload handler.
  const updated = page.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, script =>
    /id="(?:archive-reload-fix|reload-home)"/.test(script) ||
      (script.includes("scrollRestoration") && script.includes("var isReload=entry"))
      ? "" : script
  );
  const start = /<head[^>]*>\s*(?:<meta charset=["'][^"']+["']\s*\/?>)?/i;
  if (!start.test(updated)) throw Error("Cannot install reload script without a page head");
  return updated.replace(start, head => head + '<script id="reload-home">' + reloadHome + "</script>");
}

function installReloadHome(directory) {
  const archive = path.join(directory, "archive");
  const files = [path.join(directory, "index.html"), ...fs.readdirSync(archive)
    .filter(file => file.endsWith(".html")).map(file => path.join(archive, file))];
  return files.map(file => {
    const original = fs.readFileSync(file, "utf8");
    const page = useLatestOnReload(original);
    if (page !== original) fs.writeFileSync(file, page);
    return page;
  });
}

if (require.main === module) {
  if (!process.argv[2]) throw Error("Usage: node source/reload-home-build.js <site directory>");
  installReloadHome(path.resolve(process.argv[2]));
}

module.exports = installReloadHome;
