// Fixed assignment of openings to the 52 playing cards.
const cards = [
  {
    name: "Obrona Caro-Kann",
    eco: "B15",
    moves: ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4"],
    choices: ["Bf5", "Nf6"],
    rank: "2",
    suit: "♠",
  },
  {
    name: "Obrona francuska – klasyczna",
    eco: "C11",
    moves: ["e4", "e6", "d4", "d5", "Nc3", "Nf6"],
    choices: ["Bg5", "e5"],
    rank: "3",
    suit: "♠",
  },
  {
    name: "Obrona skandynawska",
    eco: "B01",
    moves: ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qa5"],
    choices: ["d4", "Nf3"],
    rank: "4",
    suit: "♠",
  },
  {
    name: "Obrona sycylijska – otwarta",
    eco: "B54",
    moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4"],
    choices: ["Nxd4", "Qxd4"],
    rank: "5",
    suit: "♠",
  },
  {
    name: "Obrona sycylijska – zamknięta",
    eco: "B23",
    moves: ["e4", "c5", "Nc3", "Nc6", "g3", "g6"],
    choices: ["Bg2", "d3"],
    rank: "6",
    suit: "♠",
  },
  {
    name: "Obrona sycylijska – wariant Alapina",
    eco: "B22",
    moves: ["e4", "c5", "c3", "Nf6", "e5", "Nd5"],
    choices: ["d4", "Nf3"],
    rank: "7",
    suit: "♠",
  },
  {
    name: "Obrona francuska – wariant awansowy",
    eco: "C02",
    moves: ["e4", "e6", "d4", "d5", "e5", "c5"],
    choices: ["c3", "Nf3"],
    rank: "8",
    suit: "♠",
  },
  {
    name: "Obrona francuska – wariant wymienny",
    eco: "C01",
    moves: ["e4", "e6", "d4", "d5", "exd5", "exd5"],
    choices: ["Nf3", "Bd3"],
    rank: "9",
    suit: "♠",
  },
  {
    name: "Caro-Kann – wariant awansowy",
    eco: "B12",
    moves: ["e4", "c6", "d4", "d5", "e5", "Bf5"],
    choices: ["Nf3", "Nc3"],
    rank: "10",
    suit: "♠",
  },
  {
    name: "Caro-Kann – wariant wymienny",
    eco: "B13",
    moves: ["e4", "c6", "d4", "d5", "exd5", "cxd5"],
    choices: ["Bd3", "Nf3"],
    rank: "J",
    suit: "♠",
  },
  {
    name: "Obrona Alechina",
    eco: "B03",
    moves: ["e4", "Nf6", "e5", "Nd5", "d4", "d6"],
    choices: ["Nf3", "c4"],
    rank: "Q",
    suit: "♠",
  },
  {
    name: "Obrona nowoczesna",
    eco: "B06",
    moves: ["e4", "g6", "d4", "Bg7", "Nc3", "d6"],
    choices: ["Be3", "f4"],
    rank: "K",
    suit: "♠",
  },
  {
    name: "Gambit Smitha-Morry",
    eco: "B21",
    moves: ["e4", "c5", "d4", "cxd4", "c3", "dxc3", "Nxc3"],
    choices: ["Nc6", "e6"],
    rank: "A",
    suit: "♠",
  },
  {
    name: "Partia włoska – Giuoco Piano",
    eco: "C50",
    moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5"],
    choices: ["c3", "d3"],
    rank: "2",
    suit: "♥",
  },
  {
    name: "Partia włoska – obrona dwóch skoczków",
    eco: "C55",
    moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6"],
    choices: ["Ng5", "d3"],
    rank: "3",
    suit: "♥",
  },
  {
    name: "Partia hiszpańska",
    eco: "C70",
    moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6"],
    choices: ["Ba4", "Bxc6"],
    rank: "4",
    suit: "♥",
  },
  {
    name: "Partia szkocka",
    eco: "C45",
    moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4"],
    choices: ["Nxd4", "Bc4"],
    rank: "5",
    suit: "♥",
  },
  {
    name: "Partia czterech skoczków",
    eco: "C47",
    moves: ["e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6"],
    choices: ["Bb5", "d4"],
    rank: "6",
    suit: "♥",
  },
  {
    name: "Partia wiedeńska",
    eco: "C29",
    moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5"],
    choices: ["fxe5", "d3"],
    rank: "7",
    suit: "♥",
  },
  {
    name: "Gambit królewski",
    eco: "C34",
    moves: ["e4", "e5", "f4", "exf4", "Nf3", "g5"],
    choices: ["h4", "Bc4"],
    rank: "8",
    suit: "♥",
  },
  {
    name: "Obrona rosyjska (Petrowa)",
    eco: "C42",
    moves: ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6"],
    choices: ["Nf3", "Nc4"],
    rank: "9",
    suit: "♥",
  },
  {
    name: "Obrona Philidora",
    eco: "C41",
    moves: ["e4", "e5", "Nf3", "d6", "d4", "exd4"],
    choices: ["Nxd4", "Qxd4"],
    rank: "10",
    suit: "♥",
  },
  {
    name: "Debiut gońca",
    eco: "C24",
    moves: ["e4", "e5", "Bc4", "Nf6", "d3", "Nc6"],
    choices: ["Nc3", "Nf3"],
    rank: "J",
    suit: "♥",
  },
  {
    name: "Partia centralna",
    eco: "C22",
    moves: ["e4", "e5", "d4", "exd4", "Qxd4", "Nc6"],
    choices: ["Qe3", "Qa4"],
    rank: "Q",
    suit: "♥",
  },
  {
    name: "Debiut Ponzianiego",
    eco: "C44",
    moves: ["e4", "e5", "Nf3", "Nc6", "c3", "Nf6"],
    choices: ["d4", "Bb5"],
    rank: "K",
    suit: "♥",
  },
  {
    name: "Gambit duński",
    eco: "C21",
    moves: ["e4", "e5", "d4", "exd4", "c3", "dxc3"],
    choices: ["Bc4", "Nxc3"],
    rank: "A",
    suit: "♥",
  },
  {
    name: "Gambit hetmański nieprzyjęty",
    eco: "D35",
    moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6"],
    choices: ["Bg5", "cxd5"],
    rank: "2",
    suit: "♦",
  },
  {
    name: "Obrona Pirca",
    eco: "B07",
    moves: ["e4", "d6", "d4", "Nf6", "Nc3", "g6"],
    choices: ["f4", "Nf3"],
    rank: "3",
    suit: "♦",
  },
  {
    name: "Gambit hetmański przyjęty",
    eco: "D20",
    moves: ["d4", "d5", "c4", "dxc4", "Nf3", "Nf6"],
    choices: ["e3", "Nc3"],
    rank: "4",
    suit: "♦",
  },
  {
    name: "Obrona słowiańska",
    eco: "D11",
    moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6"],
    choices: ["Nc3", "e3"],
    rank: "5",
    suit: "♦",
  },
  {
    name: "System londyński",
    eco: "D02",
    moves: ["d4", "d5", "Nf3", "Nf6", "Bf4", "e6"],
    choices: ["e3", "Nbd2"],
    rank: "6",
    suit: "♦",
  },
  {
    name: "Obrona królewsko-indyjska",
    eco: "E61",
    moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7"],
    choices: ["e4", "Nf3"],
    rank: "7",
    suit: "♦",
  },
  {
    name: "Obrona Nimzowitscha (nimzoindyjska)",
    eco: "E20",
    moves: ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4"],
    choices: ["e3", "Qc2"],
    rank: "8",
    suit: "♦",
  },
  {
    name: "Obrona holenderska",
    eco: "A80",
    moves: ["d4", "f5", "g3", "Nf6", "Bg2", "g6"],
    choices: ["Nf3", "c4"],
    rank: "9",
    suit: "♦",
  },
  {
    name: "Stara obrona Benoni",
    eco: "A43",
    moves: ["d4", "c5", "d5", "Nf6", "c4", "e6"],
    choices: ["Nc3", "Nf3"],
    rank: "10",
    suit: "♦",
  },
  {
    name: "System Jobavy-Londyn",
    eco: "D01",
    moves: ["d4", "d5", "Nc3", "Nf6", "Bf4", "e6"],
    choices: ["e3", "Nb5"],
    rank: "J",
    suit: "♦",
  },
  {
    name: "System Colle'a",
    eco: "D05",
    moves: ["d4", "d5", "Nf3", "Nf6", "e3", "e6"],
    choices: ["Bd3", "c3"],
    rank: "Q",
    suit: "♦",
  },
  {
    name: "Obrona Grünfelda",
    eco: "D80",
    moves: ["d4", "Nf6", "c4", "g6", "Nc3", "d5"],
    choices: ["cxd5", "Nf3"],
    rank: "K",
    suit: "♦",
  },
  {
    name: "Obrona hetmańsko-indyjska",
    eco: "E12",
    moves: ["d4", "Nf6", "c4", "e6", "Nf3", "b6"],
    choices: ["g3", "Nc3"],
    rank: "A",
    suit: "♦",
  },
  {
    name: "Partia angielska – odwrócona sycylijska",
    eco: "A22",
    moves: ["c4", "e5", "Nc3", "Nf6", "g3", "d5"],
    choices: ["cxd5", "Bg2"],
    rank: "2",
    suit: "♣",
  },
  {
    name: "Partia angielska – symetryczna",
    eco: "A30",
    moves: ["c4", "c5", "Nc3", "Nc6", "g3", "g6"],
    choices: ["Bg2", "Nf3"],
    rank: "3",
    suit: "♣",
  },
  {
    name: "Debiut Rétiego",
    eco: "A09",
    moves: ["Nf3", "d5", "c4", "e6", "g3", "Nf6"],
    choices: ["Bg2", "b3"],
    rank: "4",
    suit: "♣",
  },
  {
    name: "Atak Nimzowitscha-Larsena",
    eco: "A01",
    moves: ["b3", "e5", "Bb2", "Nc6", "e3", "d5"],
    choices: ["Bb5", "Nf3"],
    rank: "5",
    suit: "♣",
  },
  {
    name: "Debiut Birda",
    eco: "A03",
    moves: ["f4", "d5", "Nf3", "Nf6", "e3", "g6"],
    choices: ["b3", "Be2"],
    rank: "6",
    suit: "♣",
  },
  {
    name: "Debiut polski (Sokolskiego)",
    eco: "A00",
    moves: ["b4", "e5", "Bb2", "Bxb4", "Bxe5", "Nf6"],
    choices: ["Nf3", "c4"],
    rank: "7",
    suit: "♣",
  },
  {
    name: "Debiut węgierski (Benko)",
    eco: "A00",
    moves: ["g3", "d5", "Bg2", "e5", "d3", "Nc6"],
    choices: ["Nf3", "Nc3"],
    rank: "8",
    suit: "♣",
  },
  {
    name: "Debiut van Geeta",
    eco: "A00",
    moves: ["Nc3", "d5", "e4", "d4", "Nce2", "e5"],
    choices: ["Ng3", "d3"],
    rank: "9",
    suit: "♣",
  },
  {
    name: "Obrona Owena",
    eco: "B00",
    moves: ["e4", "b6", "d4", "Bb7", "Bd3", "e6"],
    choices: ["Nf3", "Nc3"],
    rank: "10",
    suit: "♣",
  },
  {
    name: "Obrona Nimzowitscha (1.e4 Sc6)",
    eco: "B00",
    moves: ["e4", "Nc6", "d4", "d5", "Nc3", "dxe4"],
    choices: ["d5", "Be3"],
    rank: "J",
    suit: "♣",
  },
  {
    name: "Gambit Englunda",
    eco: "A40",
    moves: ["d4", "e5", "dxe5", "Nc6", "Nf3", "Qe7"],
    choices: ["Bf4", "Nc3"],
    rank: "Q",
    suit: "♣",
  },
  {
    name: "Gambit Blackmara-Diemera",
    eco: "D00",
    moves: ["d4", "d5", "e4", "dxe4", "Nc3", "Nf6"],
    choices: ["f3", "Bg5"],
    rank: "K",
    suit: "♣",
  },
  {
    name: "Atak Trompowskiego",
    eco: "A45",
    moves: ["d4", "Nf6", "Bg5", "Ne4", "Bf4", "d5"],
    choices: ["e3", "f3"],
    rank: "A",
    suit: "♣",
  },
];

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
let remaining = cards.map((_, i) => i);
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
        <div class="next">
          Teraz ruch ${white ? "białych ♔" : "czarnych ♚"} — wybierz jeden:
        </div>
        <div class="choices">
          ${c.choices
            .map(
              (m, k) =>
                `<button class="choice" data-choice="${k}" aria-pressed="false">${num}${pl(m)}</button>`,
            )
            .join("")}
        </div>
        <div class="chosen" id="chosen"></div>
      </div>
    </div>`;

  document.querySelectorAll(".choice").forEach((b) => {
    b.onclick = () => {
      choice = Number(b.dataset.choice);

      document.querySelectorAll(".choice").forEach((x, k) => {
        x.classList.toggle("active", k === choice);
        x.setAttribute("aria-pressed", String(k === choice));
      });

      $("chosen").textContent = `Wybrano: ${num}${pl(c.choices[choice])}`;
    };
  });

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

$("draw").onclick = draw;
$("reset").onclick = reset;
$("filter").oninput = renderList;

counter();
renderList();
