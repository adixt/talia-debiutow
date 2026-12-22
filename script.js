import { diagram } from "./board.js?v=7-chess-1.4.0";

let cards = [];
let remaining = [];

// Pip positions on numbered cards.
const pips = {
  2: [[2, 1], [2, 5]],
  3: [[2, 1], [2, 3], [2, 5]],
  4: [[1, 1], [3, 1], [1, 5], [3, 5]],
  5: [[1, 1], [3, 1], [2, 3], [1, 5], [3, 5]],
  6: [[1, 1], [3, 1], [1, 3], [3, 3], [1, 5], [3, 5]],
  7: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3], [1, 5], [3, 5]],
  8: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3], [2, 4], [1, 5], [3, 5]],
  9: [[1, 1], [3, 1], [1, 2], [3, 2], [2, 3], [1, 4], [3, 4], [1, 5], [3, 5]],
  10: [[1, 1], [3, 1], [2, 2], [1, 2], [3, 2], [1, 4], [3, 4], [2, 4], [1, 5], [3, 5]],
};

const $ = (id) => document.getElementById(id);

let current = -1;
let choice = -1;

const red = (c) => c.suit === "♥" || c.suit === "♦";
const pl = (s) =>
  s.replace(/^[KQRBN]/, (x) => ({ K: "K", Q: "H", R: "W", B: "G", N: "S" })[x]);

function face(c) {
  const corner = `<span>${c.rank}</span><span>${c.suit}</span>`;

  const center = pips[c.rank]
    ? `<div class="pips">${pips[c.rank]
        .map(
          ([x, y]) =>
            `<span class="pip" style="grid-column:${x};grid-row:${y};transform:rotate(${y >= 4 ? 180 : 0}deg)">${c.suit}</span>`,
        )
        .join("")}</div>`
    : `<div class="royal"><div>${({ A: c.suit, J: "♞", Q: "♛", K: "♚" })[c.rank]}<small>${c.suit}</small></div></div>`;

  return `
    <div class="playing ${red(c) ? "red" : ""}" role="img" aria-label="Karta ${c.rank}${c.suit}">
      <div class="corner">${corner}</div>
      ${center}
      <div class="corner bottom">${corner}</div>
    </div>`;
}

function counter() {
  $("counter").textContent = `${remaining.length} / 52 kart`;
  $("reset").hidden = remaining.length === 52;
  $("draw").textContent =
    remaining.length === 0
      ? "NOWA TALIA — LOSUJ"
      : current < 0
        ? "WYLOSUJ KARTĘ"
        : "LOSUJ NASTĘPNĄ";
}

function choiceButton(option, index, number) {
  const title = option.label
    ? `${option.eco} · ${option.lichess}`
    : "Opis ruchu bez odrębnej nazwy wariantu";

  return `
    <button class="choice ${option.label ? "" : "description"}" data-choice="${index}" aria-pressed="false"
            title="${title}">
      <strong>${number}${pl(option.move)}</strong>
      <span>${option.label || option.description}</span>
    </button>`;
}

function render(i) {
  current = i;
  choice = -1;

  const c = cards[i];
  const n = Math.floor(c.moves.length / 2) + 1;
  const white = c.moves.length % 2 === 0;
  const num = white ? `${n}.` : `${n}...`;
  let rows = "";

  for (let j = 0; j < c.moves.length; j += 2) {
    rows += `
      <tr>
        <td>${j / 2 + 1}.</td>
        <td>${pl(c.moves[j])}</td>
        <td>${c.moves[j + 1] ? pl(c.moves[j + 1]) : "—"}</td>
      </tr>`;
  }

  $("stage").innerHTML = `
    <div class="result fade">
      <div class="summary">
        ${face(c)}
        <div>
        <div class="meta">ECO ${c.eco}</div>
        <h1>${c.name}</h1>
        <div class="moves">
          <table>
            <thead>
              <tr>
                <th></th>
                <th>Białe</th>
                <th>Czarne</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        </div>
      </div>
      <div class="selection">
        <div class="next">
          Teraz ruch ${white ? "białych ♔" : "czarnych ♚"} — wybierz jeden:
        </div>
        <div class="choices">
          ${c.choices.map((option, k) => choiceButton(option, k, num)).join("")}
        </div>
      </div>
      <div class="visual">
        <div id="board"></div>
        <div class="board-tools">
          <button id="flip" type="button">↻ Obróć</button>
          <button id="backToMoves" type="button" hidden>Wróć do wyboru</button>
          <button id="toggle" type="button" aria-pressed="true" hidden>Ukryj strzałki</button>
        </div>
        <div id="boardHint">Kliknij figurę lub pole na końcu złotej strzałki.</div>
        <div id="legend" hidden>
          <span>Ruch</span><span>Plan / obrona</span><span>Przeciwnik</span>
        </div>
        <div class="lichess">
          <a id="analysis" target="_blank" rel="noopener noreferrer">Analizuj na Lichess ↗</a>
          <a id="play" target="_blank" rel="noopener noreferrer">Graj z komputerem ↗</a>
          <div><strong id="player"></strong> · Towarzyska 10+2 · Zalecany poziom 1</div>
        </div>
      </div>
      <div class="feedback" aria-live="polite" aria-atomic="true">
        <div class="chosen" id="chosen"></div>
        <p class="plan" id="plan"></p>
      </div>
    </div>`;

  let reversed = false;
  let visible = true;
  let pending = "";
  const buttons = document.querySelectorAll(".choice");
  const hint = $("boardHint").textContent;
  function highlight(indices) {
    buttons.forEach((button, index) => button.classList.toggle("suggested", indices.includes(index)));
  }
  function refreshBoard() {
    $("board").innerHTML = diagram(c, c.choices[choice], reversed, visible, pending);
    const fen = $("board").firstElementChild.dataset.fen;
    const asWhite = white !== reversed;
    const color = asWhite ? "white" : "black";
    $("player").textContent = asWhite ? "Grasz białymi" : "Grasz czarnymi";
    $("analysis").href = `https://lichess.org/analysis/${fen.replaceAll(" ", "_")}?color=${color}`;
    const params = new URLSearchParams({ fen, color, minutesPerSide: 10, increment: 2 });
    $("play").href = `https://lichess.org/?${params}#ai`;
    $("boardHint").hidden = choice >= 0;
    $("backToMoves").hidden = choice < 0;
    $("legend").hidden = !visible || choice < 0;
    $("toggle").hidden = choice < 0;
    $("toggle").setAttribute("aria-pressed", String(visible));
    $("toggle").textContent = visible ? "Ukryj strzałki" : "Pokaż strzałki";
  }
  refreshBoard();
  $("flip").onclick = () => {
    reversed = !reversed;
    refreshBoard();
  };
  $("toggle").onclick = () => {
    visible = !visible;
    refreshBoard();
  };

  function select(index) {
    choice = index;
    pending = "";
    highlight([]);
    buttons.forEach((button, k) => {
      button.classList.toggle("active", k === choice);
      button.setAttribute("aria-pressed", String(k === choice));
    });
    visible = true;
    refreshBoard();
    const option = c.choices[choice];
    $("chosen").textContent = option ? `Wybrano: ${num}${pl(option.move)}` : "";
    $("plan").textContent = option?.plan || "";
    $("boardHint").textContent = hint;
  }

  buttons.forEach((button, index) => {
    button.onclick = () => select(index);
  });
  $("backToMoves").onclick = () => select(-1);
  $("board").onclick = (event) => {
    const pick = event.target.closest("[data-pick]");
    if (!pick) return;
    const indices = pick.dataset.options.split(" ").map(Number);
    if (indices.length === 1) {
      select(indices[0]);
      return;
    }
    pending = pending === pick.dataset.pick ? "" : pick.dataset.pick;
    highlight(pending ? indices : []);
    $("boardHint").textContent = !pending ? hint : pick.classList.contains("source")
      ? "Wybierz podświetlone pole docelowe."
      : "Wybierz figurę, którą chcesz bić.";
    refreshBoard();
    if (event.detail === 0) {
      $("board").querySelector(".related, .selected")?.focus();
    }
  };

  counter();
  renderList();
}

function draw() {
  if (!remaining.length) remaining = cards.map((_, i) => i);

  const k = Math.floor(Math.random() * remaining.length);
  const i = remaining.splice(k, 1)[0];

  render(i);
}

function reset() {
  remaining = cards.map((_, i) => i);
  current = -1;
  choice = -1;

  $("stage").innerHTML = `
    <div class="deck">
      <div class="back"><span>♞</span></div>
    </div>`;

  counter();
  renderList();
}

function normalize(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l")
    .replace(/\s+/g, "");
}

function renderList() {
  const q = normalize($("filter").value);

  $("list").innerHTML =
    cards
      .map((c, i) => ({ c, i }))
      .filter(({ c }) =>
        normalize(`${c.rank}${c.suit} ${c.name} ${c.eco}`).includes(q),
      )
      .map(
        ({ c, i }) => `
          <button data-index="${i}" class="${current === i ? "selected" : ""}">
            <span class="mini ${red(c) ? "red" : ""}">${c.rank}${c.suit}</span>
            <span>${c.name}</span>
          </button>`,
      )
      .join("") || '<div class="note">Nie znaleziono karty.</div>';

  document.querySelectorAll("#list button").forEach((b) => {
    b.onclick = () => {
      render(Number(b.dataset.index));
      $("catalog").open = false;
    };
  });
}

function validateDeck(data) {
  const deck = data?.cards;
  if (!Array.isArray(deck) || deck.length !== 52) return false;

  const ids = new Set();
  for (const card of deck) {
    if (!card || !/^(?:[2-9]|10|[JQKA])$/.test(card.rank) ||
        !/^[♠♥♦♣]$/.test(card.suit) || !card.name || !card.eco ||
        !Array.isArray(card.moves) || !card.moves.length ||
        !card.moves.every(move => typeof move === "string" && move) ||
        !Array.isArray(card.choices) || card.choices.length < 2 ||
        card.choices.length > 4 ||
        !card.choices.every(option => typeof option?.move === "string" &&
          option.move && (option.label || option.description))) return false;
    ids.add(card.rank + card.suit);
  }
  return ids.size === 52;
}

async function loadDeck() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const response = await fetch("./debiuty.json", {
      cache: "no-store",
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!validateDeck(data)) throw new Error("Niepoprawna talia");
    return data.cards;
  } finally {
    clearTimeout(timer);
  }
}

async function init() {
  const button = $("draw");
  button.disabled = true;
  button.textContent = "Ładowanie talii…";
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      cards = await loadDeck();
      break;
    } catch (error) {
      if (attempt === 0) continue;
      console.warn("Nie udało się pobrać talii", error);
      $("stage").textContent = "Nie udało się pobrać talii. Sprawdź połączenie.";
      button.textContent = "Spróbuj ponownie";
      button.onclick = init;
      button.disabled = false;
      return;
    }
  }

  reset();
  button.onclick = draw;
  $("reset").onclick = reset;
  $("filter").oninput = renderList;
  button.disabled = false;
  $("catalog").hidden = false;
}

init();
