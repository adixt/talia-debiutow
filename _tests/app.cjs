const fs = require("node:fs");
const vm = require("node:vm");

function app(fetch, timers = {}) {
  const elements = {};
  const get = id => elements[id] ??= { value: "", setAttribute(name, value) { this[name] = value; } };
  elements.board = {
    get firstElementChild() {
      const [, fen] = this.innerHTML.match(/data-fen="([^"]+)"/);
      return { dataset: { fen } };
    },
  };
  get("draw").disabled = get("catalog").hidden = true;
  const context = vm.createContext({
    diagram: require("../board.js").diagram, fetch, console, URLSearchParams, AbortController, setTimeout, clearTimeout, ...timers,
    document: { getElementById: get, querySelectorAll: () => [] },
  });
  const ready = vm.runInContext(fs.readFileSync("script.js", "utf8").replace(/^import .*;/, ""), context);
  return { get, ready, context };
}

module.exports = { app };
