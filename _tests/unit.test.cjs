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

test("every diagram replays legal moves and arrows originate on occupied squares", () => {
  const { Chess } = require("../vendor/chess-0.13.4.js");
  for (const card of deck.cards) {
    const game = new Chess();
    for (const san of card.moves) assert.ok(game.move(san));
    for (const option of card.choices) {
      const move = game.move(option.move);
      assert.ok(move);
      const html = context.diagram(card, option);
      assert.ok(html.includes(`data-fen="${game.fen()}"`));
      assert.ok(html.includes(`class="arrow played" data-arrow="${move.from + move.to}"`));
      assert.ok(option.arrows.length);
      for (const pair of option.arrows) {
        assert.match(pair, /^[a-h][1-8][a-h][1-8]$/);
        const piece = game.get(pair.slice(0, 2));
        assert.ok(piece);
        const kind = piece.color === move.color ? "idea" : "reply";
        assert.ok(html.includes(`class="arrow ${kind}" data-arrow="${pair}"`));
      }
      game.undo();
    }
  }
});

test("each suggested move can be chosen by its piece or target", () => {
  const { Chess } = require("../vendor/chess-0.13.4.js");
  for (const card of deck.cards) {
    const game = new Chess();
    card.moves.forEach(move => game.move(move));
    const html = context.diagram(card);
    const picks = new Map([...html.matchAll(/data-pick="(\w+)" data-options="([\d ]+)"/g)]
      .map(([, square, ids]) => [square, ids.split(" ").map(Number)]));
    assert.equal(html.match(/class="arrow candidate"/g).length, card.choices.length);
    card.choices.forEach(({ move }, index) => {
      const { from, to } = game.move(move);
      game.undo();
      assert.ok(html.includes(`data-arrow="${from}${to}"`));
      assert.ok(picks.get(from).includes(index));
      assert.ok(picks.get(to).includes(index));
      assert.ok(picks.get(from).length === 1 || picks.get(to).length === 1);
    });
  }
});
