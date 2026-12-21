const fs = require("node:fs");
const vm = require("node:vm");

function app(fetch, timers = {}) {
  const elements = {};
  const get = id => elements[id] ??= { value: "" };
  get("draw").disabled = get("catalog").hidden = true;
  const context = vm.createContext({
    fetch, console, AbortController, setTimeout, clearTimeout, ...timers,
    document: { getElementById: get, querySelectorAll: () => [] },
  });
  const ready = vm.runInContext(fs.readFileSync("script.js", "utf8"), context);
  return { get, ready, context };
}

module.exports = { app };
