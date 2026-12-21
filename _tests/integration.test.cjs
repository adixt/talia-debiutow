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
