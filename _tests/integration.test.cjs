const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { app } = require("./app.cjs");
const deck = readFileSync("debiuty.json", "utf8");

test("updated HTML cannot reuse the old script that ignores disabled and hidden", () => {
  const html = readFileSync("index.html", "utf8");
  assert.match(html, /src="\.\/script\.js\?v=[\w.-]+"/);
});

test("temporary missing JSON recovers without a page reload", async () => {
  let calls = 0;
  const { get, ready } = app(async () =>
    ++calls === 1 ? new Response("", { status: 404 }) : new Response(deck)
  );
  await ready;
  assert.equal(get("catalog").hidden, false);
  assert.equal(get("draw").disabled, false);
  assert.equal(calls, 2);
});

test("complete deck draws without replacement and resets", async () => {
  const { get, ready } = app(async () => new Response(deck));
  await ready;
  const seen = new Set();
  for (let n = 0; n < 52; n++) {
    get("draw").onclick();
    const html = get("stage").innerHTML;
    seen.add(html.match(/aria-label="Karta (.*?)"/)[1]);
    assert.match(html, /class="choice /);
  }
  assert.equal(seen.size, 52);
  assert.equal(get("counter").textContent, "0 / 52 kart");
  get("draw").onclick();
  assert.equal(get("counter").textContent, "51 / 52 kart");
  get("reset").onclick();
  assert.equal(get("counter").textContent, "52 / 52 kart");
});

test("hung requests time out and manual retry restores the catalog", async () => {
  let online = false;
  const { get, ready } = app(async (_, { signal }) => {
    if (online) return new Response(deck);
    return new Promise((_, reject) => {
      signal.addEventListener("abort", () => reject(signal.reason));
    });
  }, { setTimeout: fn => setTimeout(fn, 5) });
  await ready;
  assert.equal(get("draw").textContent, "Spróbuj ponownie");
  online = true;
  await get("draw").onclick();
  assert.equal(get("catalog").hidden, false);
  assert.equal(get("draw").textContent, "WYLOSUJ KARTĘ");
});

test("Pages loads the locked chess.js module through versioned imports", () => {
  const { version } = require("../package-lock.json").packages["node_modules/chess.js"];
  assert.ok(readFileSync("index.html", "utf8").includes(`-chess-${version}"`));
  assert.ok(readFileSync("script.js", "utf8").includes(`-chess-${version}"`));
  assert.ok(readFileSync("board.js", "utf8").includes(`./vendor/chess.js?v=${version}"`));
  assert.deepEqual(readFileSync("vendor/chess.js"), readFileSync("node_modules/chess.js/dist/esm/chess.js"));
});
