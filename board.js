import { Chess } from "./vendor/chess.js?v=1.4.0";

// A 48-unit drawing for each piece. Shared silhouettes keep both armies legible.
const silhouettes = {
  p: '<path d="M13 39Q13 32 19 29Q15 24 20 18A7 7 0 1 1 28 18Q33 24 29 29Q35 32 35 39Z"/>',
  r: '<path d="M11 8H17V14H21V8H27V14H31V8H37V18L33 22V33L37 39H11L15 33V22L11 18Z"/>',
  n: '<path d="M10 39Q12 32 24 23L24 19L13 26L7 22L17 9L17 4L24 8Q39 9 37 39Z"/>',
  b: '<path d="M11 39Q20 33 19 28C9 19 19 13 24 7C29 13 39 19 29 28Q28 33 37 39Z"/><circle cx="24" cy="7" r="3"/>',
  q: '<path d="M13 39L7 13L17 24L16 9L24 23L32 9L31 24L41 13L35 39Z"/>' +
    [[7,13],[16,9],[32,9],[41,13]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join(""),
  k: '<path d="M24 4V14M19 8H29" stroke-width="3"/><path d="M13 39L12 31C-1 16 15 11 20 20Q16 14 24 12Q32 14 28 20C33 11 49 16 36 31L35 39Z"/>',
};
const details = {
  p: "M19 29H29", r: "M13 18H35M16 22H32M16 33H32",
  n: "M18 15h1M11 22h1M27 12Q34 16 33 30", b: "M20 28H28M20 21L28 13",
  q: "M14 30Q24 26 34 30M15 34H33", k: "M13 31Q24 26 35 31M24 28V21M14 35Q24 31 34 35",
};

function symbol([type, shape]) {
  const width = type === "p" ? 26 : 32;
  return `<g id="piece-${type}" stroke="#15272a" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">
    ${shape}
    <rect x="${24-width/2}" y="37" width="${width}" height="5" rx="2"/>
    <path d="${details[type]}" fill="none" stroke="currentColor" stroke-width="1.7"/>
  </g>`;
}

function point(square, flip) {
  const x = square.charCodeAt(0) - 97;
  const y = 8 - Number(square[1]);
  return [(flip ? 7-x : x)*48, (flip ? 7-y : y)*48];
}

function arrow(from, to, flip, kind) {
  const [x,y] = point(from, flip);
  const [u,v] = point(to, flip);
  const angle = Math.atan2(v-y, u-x)*180/Math.PI;
  const length = Math.hypot(u-x, v-y)-10;
  const path = `M7 0H${length-10}`;
  return `<g class="arrow ${kind}" data-arrow="${from}${to}" transform="translate(${x+24} ${y+24}) rotate(${angle})">
    <path d="${path}" stroke="#201d19" stroke-opacity=".55" stroke-width="7"/>
    <path d="${path}" stroke="currentColor" stroke-width="4.5"/>
    <path d="M${length} 0l-14 -8v16Z" stroke="#382414" stroke-width="1" fill="currentColor"/>
  </g>`;
}

// Group by both endpoints: one piece may have several moves, and two
// pieces may be able to capture on the same square.
function candidates(game, card, flip, pending) {
  const moves = card.choices.map(({ move }) => {
    const legal = game.move(move);
    if (!legal) throw new Error(move);
    game.undo();
    return legal;
  });
  const targets = new Map();
  let marks = "", controls = "";
  moves.forEach(({ from, to }, index) => {
    const active = !pending || pending === from || pending === to;
    if (active) marks += arrow(from, to, flip, "candidate");
    for (const square of [from, to]) {
      if (!targets.has(square)) targets.set(square, []);
      targets.get(square).push(index);
    }
  });
  for (const [square, indices] of targets) {
    const [x, y] = point(square, flip);
    const isSource = moves[indices[0]].from === square;
    const match = indices.some(i => [moves[i].from, moves[i].to].includes(pending));
    const state = square === pending ? "selected" : match ? "related" : "";
    const names = indices.map(i => card.choices[i].label || card.choices[i].description);
    controls += `<button type="button" class="pick ${isSource ? "source" : "destination"} ${state}"
      style="left:${x/384*100}%;top:${y/384*100}%" data-pick="${square}" data-options="${indices.join(" ")}"
      aria-label="${isSource ? "Figura" : "Pole"} ${square}, ${names.join(", ")}"></button>`;
  }
  return { marks, controls };
}

export function diagram(card, option, reversed = false, visible = true, pending = "") {
  const game = new Chess();
  for (const move of card.moves) {
    if (!game.move(move)) throw new Error(move);
  }
  const side = game.turn();
  const flip = (side === "b") !== reversed;
  const move = option && game.move(option.move);
  if (option && !move) throw new Error(option.move);
  let squares = "", pieces = "", marks = "";
  const labels = [];
  for (const file of "abcdefgh") {
    for (let rank = 1; rank <= 8; rank++) {
      const square = file + rank;
      const [x,y] = point(square, flip);
      const dark = (x+y)%96 !== 0;
      const lightColor = "#f4e8cc", darkColor = "#608878";
      const highlighted = move && [move.from,move.to].includes(square);
      const bg = highlighted ? (dark ? "#ba9c48" : "#f8d77f") : (dark ? darkColor : lightColor);
      squares += `<rect x="${x}" y="${y}" width="48" height="48" fill="${bg}"/>`;
      const ink = dark ? lightColor : "#34554a";
      if (!x) squares += `<text x="2" y="${y+11}" fill="${ink}">${rank}</text>`;
      if (y === 336) squares += `<text x="${x+39}" y="382" fill="${ink}">${file}</text>`;
      const p = game.get(square);
      if (!p) continue;
      const white = p.color === "w";
      pieces += `<use href="#piece-${p.type}" x="${x}" y="${y}" data-square="${square}" data-piece="${p.color+p.type}"
        fill="${white ? "#fffdf6" : "#19272c"}" color="${white ? "#15272a" : "#f4e8cc"}"/>`;
    }
  }
  let controls = "";
  if (!move) {
    ({ marks, controls } = candidates(game, card, flip, pending));
  }
  if (move && visible) {
    marks += arrow(move.from, move.to, flip, "played");
    labels.push(`Ruch ${move.from}–${move.to}`);
    for (const pair of option.arrows || []) {
      const from = pair.slice(0,2), to = pair.slice(2);
      const mine = game.get(from)?.color === side;
      marks += arrow(from, to, flip, mine ? "idea" : "reply");
      labels.push(`${mine ? "Plan" : "Przeciwnik"} ${from}–${to}`);
    }
  }
  const title = `Pozycja po ${move?.san || card.moves.at(-1)}. Na dole ${flip ? "czarne" : "białe"}. ${labels.join(". ")}`;
  return `<svg viewBox="0 0 384 384" role="img" aria-label="${title}" data-fen="${game.fen()}">
    <defs>${Object.entries(silhouettes).map(symbol).join("")}</defs>
    ${squares}${pieces}${marks}
  </svg>${controls}`;
}
