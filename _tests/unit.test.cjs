const test = require("node:test");
const assert = require("node:assert/strict");
const { app } = require("./app.cjs");
const deck = require("../debiuty.json");
const { context } = app(async () => Response.json(deck));

test("search ignores spaces, case and accents", () => {
  assert.equal(context.normalize(" SŁOWIAŃSKA "), "slowianska");
  assert.equal(context.normalize("3 ♦"), "3♦");
});

test("card data rejects duplicates, old choices and missing labels", () => {
  assert.ok(context.validateDeck(deck));
  for (const change of [
    cards => cards.pop(),
    cards => cards[0] = cards[1],
    cards => cards[0].choices = ["Nf3", "f4"],
    cards => cards[0].choices[0] = { move: "e4" },
  ]) {
    const copy = structuredClone(deck);
    change(copy.cards);
    assert.equal(context.validateDeck(copy), false);
  }
});

test("Polish notation and move numbers", () => {
  assert.match(context.choiceButton({ move: "Nf3" }, 0, "4."), />4.Sf3</);
  assert.match(context.choiceButton({ move: "Bf5" }, 1, "4..."), />4...Gf5</);
});

test("every continuation has a distinct, concise plan on its card", () => {
  for (const card of deck.cards) {
    const plans = card.choices.map(option => option.plan);
    assert.equal(new Set(plans).size, plans.length);
    for (const plan of plans) {
      assert.match(plan, /^[^.?!]+[.?!]( [^.?!]+[.?!]){0,2}$/u);
    }
  }
});
