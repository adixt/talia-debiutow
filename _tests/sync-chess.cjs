// GitHub Pages serves the committed ES module without a build step.
const fs = require("node:fs");
const source = ["dist/esm/chess.js", "chess.js"]
  .map(file => "node_modules/chess.js/" + file)
  .find(file => fs.existsSync(file));
if (!source) throw new Error("Cannot find the chess.js ES module. Run npm ci first.");
fs.copyFileSync(source, "vendor/chess.js");
