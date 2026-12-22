// Pages publishes the files committed on main. Refresh the full import chain
// so a cached parent module cannot keep loading an older chess.js.
const fs = require("node:fs");
const root = "node_modules/chess.js";
const version = JSON.parse(fs.readFileSync(root + "/package.json", "utf8")).version;
if (!/^\d+\.\d+\.\d+(-[\w.-]+)?$/.test(version)) throw new Error("Invalid chess.js version");
const source = [root + "/dist/esm/chess.js", root + "/chess.js"].find(file => fs.existsSync(file));
if (!source) throw new Error("Cannot find the chess.js ES module. Run npm ci first.");

function update(file, pattern, replacement) {
  const text = fs.readFileSync(file, "utf8");
  if (!pattern.test(text)) throw new Error("Missing versioned script URL in " + file);
  fs.writeFileSync(file, text.replace(pattern, replacement));
}

update("board.js", /(\.\/vendor\/chess\.js\?v=)[\w.-]+"/, '$1' + version + '"');
update("script.js", /(\.\/board\.js\?v=\d+)(?:-chess-[\w.-]+)?"/, '$1-chess-' + version + '"');
update("index.html", /(\.\/script\.js\?v=\d+)(?:-chess-[\w.-]+)?"/, '$1-chess-' + version + '"');
fs.copyFileSync(source, "vendor/chess.js");
