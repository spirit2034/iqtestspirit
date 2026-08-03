const COLORS = {
  blue: "#3b82f6",
  red: "#ef4444",
  green: "#22c55e",
  purple: "#8b5cf6",
  cyan: "#11b5c8",
  orange: "#f97316",
  amber: "#f59e0b",
  amber2: "#f7c873",
  amber3: "#f4e7cc",
  pink: "#e11d48",
  magenta: "#d63eea",
  ink: "#64748b",
  lightCyan: "#67d3df",
  paleCyan: "#cceff5"
};

const s = (shape, color, size = 0.62, rotate = 0, style = "solid") => ({ kind: "shape", shape, color, size, rotate, style });
const row = (shape, color, count, size = 0.34) => ({ kind: "row", shape, color, count, size });
const combo = (outer, inner) => ({ kind: "combo", outer, inner });
const pair = (left, right) => ({ kind: "pair", left, right });
const q = { kind: "missing" };
const pick = (items, index) => items[(index % items.length + items.length) % items.length];
const matrix3 = (factory) => [
  factory(0, 0), factory(0, 1), factory(0, 2),
  factory(1, 0), factory(1, 1), factory(1, 2),
  factory(2, 0), factory(2, 1), q
];
const mkMatrix = (title, factory, options, answer, difficulty) => ({
  title,
  matrix: matrix3(factory),
  options,
  answer,
  difficulty
});

const questions = [
  {
    title: "Какой узор завершает сетку?",
    matrix: [s("circle", "blue", .68), s("circle", "blue", .48), s("circle", "blue", .32), s("square", "blue", .66), s("square", "blue", .46), s("square", "blue", .30), s("triangle", "blue", .64), s("triangle", "blue", .44), q],
    options: [s("triangle", "blue", .62), s("circle", "blue", .30), s("triangle", "blue", .30), s("square", "blue", .30)],
    answer: 2
  },
  {
    title: "Какой узор завершает сетку?",
    matrix: [s("circle", "red"), s("circle", "blue"), s("circle", "green"), s("circle", "blue"), s("circle", "green"), s("circle", "red"), s("circle", "green"), s("circle", "red"), q],
    options: [s("circle", "blue"), s("circle", "red"), s("circle", "green"), s("circle", "amber")],
    answer: 0
  },
  { title: "Какое число продолжает последовательность: 2, 6, 18, 54, ?", options: ["108", "162", "72", "96"], answer: 1 },
  {
    title: "Какой узор завершает сетку?",
    matrix: [s("triangle", "purple", .58, 0), s("triangle", "purple", .58, 90), s("triangle", "purple", .58, 180), s("star", "purple", .62, 0), s("star", "purple", .62, 25), s("star", "purple", .62, -25), s("diamond", "purple", .60, 0), s("diamond", "purple", .60, 18), q],
    options: [s("diamond", "purple", .58, 0), s("diamond", "purple", .58, 90), s("diamond", "purple", .58, -18), s("star", "purple", .62)],
    answer: 1
  },
  { title: "Какая буква продолжает ряд: Я, Ф, М, А, М, И, И, ?", options: ["А", "С", "О", "И"], answer: 0 },
  { title: "Выберите слово, наиболее противоположное по значению слову БЕЗЖАЛОСТНЫЙ:", options: ["Милосердный", "Злобный", "Черствый", "Двухличный"], answer: 0 },
  { title: "Какое число следующее в последовательности: 1, 8, 27, ?", options: ["64", "125", "130", "150"], answer: 0 },
  {
    title: "Какой узор завершает сетку?",
    matrix: [s("circle", "red"), s("triangle", "blue"), s("square", "green"), s("triangle", "green"), s("square", "red"), s("circle", "blue"), s("square", "blue"), s("circle", "green"), q],
    options: [s("triangle", "red"), s("circle", "red"), s("triangle", "blue"), s("square", "red")],
    answer: 0
  },
  { title: "Выберите пару слов, выражающую такое же отношение, как ХИРУРГ : СКАЛЬПЕЛЬ:", options: ["Учитель : ученик", "Художник : кисть", "Водитель : дорога", "Повар : ресторан"], answer: 1 },
  { title: "Если 5 машин делают 5 деталей за 5 минут, сколько времени потребуется 100 машинам, чтобы сделать 100 деталей?", options: ["100 минут", "5 минут", "20 минут", "50 минут"], answer: 1 },
  {
    title: "Какой узор завершает сетку?",
    matrix: [s("circle", "cyan"), s("square", "cyan"), s("triangle", "cyan"), s("triangle", "cyan"), s("circle", "cyan"), s("square", "cyan"), s("square", "cyan"), s("triangle", "cyan"), q],
    options: [s("square", "cyan"), s("triangle", "cyan"), s("diamond", "cyan"), s("circle", "cyan")],
    answer: 3
  },
  { title: "Производительность команды: пн. - 45 единиц/ч, вт. - 52 единицы/ч, ср. - 38 единиц/ч, чт. - 61 единица/ч, пт. - 44 единицы/ч. Каков средний дневной выпуск?", options: ["46", "48", "50", "52"], answer: 1 },
  {
    title: "Какой узор завершает сетку?",
    matrix: [s("circle", "red"), s("circle", "blue"), s("circle", "green"), s("square", "red"), s("square", "blue"), s("square", "green"), s("triangle", "red"), s("triangle", "blue"), q],
    options: [s("triangle", "red"), s("square", "green"), s("triangle", "green"), s("circle", "green")],
    answer: 2
  },
  { title: "Выберите слово, которое НЕ подходит к ряду: мимолетный, скоротечный, непродолжительный, долговечный, кратковременный.", options: ["Мимолетный", "Скоротечный", "Долговечный", "Кратковременный"], answer: 2 },
  {
    title: "Какой узор завершает сетку?",
    matrix: [s("circle", "red", .42), s("triangle", "blue", .50), s("square", "green", .68), s("triangle", "green", .50), s("square", "red", .68), s("circle", "blue", .42), s("square", "blue", .68), s("circle", "green", .42), q],
    options: [s("triangle", "green", .50), s("circle", "red", .42), s("triangle", "red", .50), s("square", "red", .58)],
    answer: 2
  },
  {
    title: "Какой узор завершает сетку?",
    matrix: [combo(s("circle", "ink", .72, 0, "outline"), s("star", "red", .28)), combo(s("square", "ink", .70, 0, "outline"), s("star", "blue", .28)), combo(s("triangle", "ink", .72, 0, "outline"), s("star", "green", .28)), combo(s("circle", "ink", .72, 0, "outline"), s("diamond", "green", .28)), combo(s("square", "ink", .70, 0, "outline"), s("diamond", "red", .28)), combo(s("triangle", "ink", .72, 0, "outline"), s("diamond", "blue", .28)), combo(s("circle", "ink", .72, 0, "outline"), s("plus", "blue", .30)), combo(s("square", "ink", .70, 0, "outline"), s("plus", "green", .30)), q],
    options: [combo(s("triangle", "ink", .72, 0, "outline"), s("plus", "green", .30)), combo(s("triangle", "ink", .72, 0, "outline"), s("plus", "red", .30)), combo(s("triangle", "ink", .72, 0, "outline"), s("diamond", "red", .28)), combo(s("square", "ink", .70, 0, "outline"), s("plus", "red", .30))],
    answer: 1
  },
  {
    title: "Какой узор завершает сетку?",
    matrix: [combo(s("circle", "ink", .70, 0, "outline"), s("circle", "purple", .28)), combo(s("circle", "ink", .70, 0, "outline"), s("square", "purple", .28)), combo(s("circle", "ink", .70, 0, "outline"), s("triangle", "purple", .28)), combo(s("square", "ink", .70, 0, "outline"), s("circle", "purple", .28)), combo(s("square", "ink", .70, 0, "outline"), s("square", "purple", .28)), combo(s("square", "ink", .70, 0, "outline"), s("triangle", "purple", .28)), combo(s("triangle", "ink", .74, 0, "outline"), s("circle", "purple", .28)), combo(s("triangle", "ink", .74, 0, "outline"), s("square", "purple", .28)), q],
    options: [combo(s("triangle", "ink", .74, 0, "outline"), s("circle", "purple", .28)), combo(s("square", "ink", .70, 0, "outline"), s("triangle", "purple", .28)), combo(s("triangle", "ink", .74, 0, "outline"), s("triangle", "purple", .28)), combo(s("circle", "ink", .70, 0, "outline"), s("triangle", "purple", .28))],
    answer: 2
  },
  {
    title: "Какой узор завершает сетку?",
    matrix: [row("circle", "orange", 1), row("circle", "orange", 2), row("circle", "orange", 3), row("square", "orange", 1), row("square", "orange", 2), s("rect", "orange", .72), row("triangle", "orange", 1), row("triangle", "orange", 2), q],
    options: [row("triangle", "orange", 2), row("circle", "orange", 3), s("rect", "orange", .72), row("triangle", "orange", 3)],
    answer: 3
  },
  {
    title: "Какой узор завершает сетку?",
    matrix: [s("circle", "red", .38), s("square", "blue", .38), s("triangle", "green", .38), s("circle", "green", .58), s("square", "red", .58), s("triangle", "blue", .58), s("circle", "blue", .74), s("square", "green", .74), q],
    options: [s("triangle", "green", .70), s("triangle", "red", .70), s("triangle", "blue", .70), s("square", "red", .70)],
    answer: 1
  },
  { title: "Набор данных: 12, 15, 18, 22, 22, 25, 30. Чему равна медиана?", options: ["20", "22", "21", "18"], answer: 1 },
  {
    title: "Какой узор завершает сетку?",
    matrix: [s("circle", "blue", .54), s("square", "red", .50), combo(s("circle", "blue", .54), s("square", "red", .32)), s("triangle", "blue", .52), s("diamond", "red", .48), combo(s("triangle", "blue", .52), s("diamond", "red", .30)), s("star", "blue", .56), s("hex", "red", .50), q],
    options: [combo(s("hex", "blue", .54), s("star", "red", .30)), s("star", "red", .54), combo(s("hex", "red", .54), s("hex", "blue", .30)), combo(s("star", "blue", .56), s("hex", "red", .34))],
    answer: 3
  },
  {
    title: "Какой узор завершает сетку?",
    matrix: [s("star", "purple", .64), s("star", "purple", .58, 0, "outline"), s("star", "purple", .42, 0, "thin"), s("diamond", "purple", .66), s("diamond", "purple", .58, 18, "outline"), s("diamond", "purple", .38, 90, "thin"), s("plus", "purple", .66), s("x", "purple", .58, 0, "outline"), q],
    options: [s("plus", "purple", .42), s("x", "purple", .48, 0, "outline"), s("plus", "purple", .42, 0, "thin"), s("star", "purple", .42, 0, "thin")],
    answer: 2
  },
  {
    title: "Какой узор завершает сетку?",
    matrix: [row("circle", "red", 3), row("circle", "red", 2), row("circle", "red", 1), s("rect", "blue", .72), row("square", "blue", 2), row("square", "blue", 1), row("triangle", "green", 3), row("triangle", "green", 2), q],
    options: [row("triangle", "green", 2), row("triangle", "blue", 1), s("circle", "green", .34), row("triangle", "green", 1)],
    answer: 3
  },
  {
    title: "Какой узор завершает сетку?",
    matrix: [s("circle", "cyan", .62), s("circle", "cyan", .58, 0, "outline"), s("circle", "lightCyan", .54, 0, "thin"), s("square", "cyan", .62), s("square", "cyan", .58, 0, "outline"), s("square", "lightCyan", .54, 0, "thin"), s("hex", "cyan", .62), s("hex", "cyan", .58, 0, "outline"), q],
    options: [s("hex", "lightCyan", .54, 0, "thin"), s("hex", "cyan", .62), s("circle", "lightCyan", .54, 0, "thin"), s("hex", "cyan", .58, 0, "outline")],
    answer: 0
  },
  { title: "Какое слово является лучшим синонимом слова УТИЛИТАРНЫЙ?", options: ["Идеалистический", "Теоретический", "Практичный", "Эмоциональный"], answer: 2 },
  { title: "Выручка компании составила 2,4 млн $ в I квартале и 3,0 млн $ во II квартале. На сколько процентов она выросла?", options: ["20%", "25%", "30%", "15%"], answer: 1 },
  {
    title: "Какой узор завершает сетку?",
    matrix: [s("star", "pink", .62, 0), s("star", "pink", .62, -18), s("star", "pink", .62, 18), s("hex", "pink", .62, 30), s("hex", "pink", .62, 0), s("hex", "pink", .62, 30), s("plus", "pink", .62, 0), s("plus", "pink", .62, 14), q],
    options: [s("plus", "pink", .58, 35), s("x", "pink", .58), s("plus", "pink", .58, -20), s("plus", "pink", .58, 14)],
    answer: 3
  },
  {
    title: "Какой узор завершает сетку?",
    matrix: [row("circle", "red", 1), row("circle", "red", 2), row("circle", "red", 3), row("square", "blue", 1), row("square", "blue", 2), s("rect", "blue", .72), row("diamond", "green", 1), row("diamond", "green", 2), q],
    options: [row("diamond", "green", 3), row("diamond", "blue", 3), row("circle", "green", 3), row("diamond", "green", 2)],
    answer: 0
  },
  {
    title: "Какой узор завершает сетку?",
    matrix: [combo(s("circle", "cyan", .72, 0, "outline"), s("circle", "cyan", .34)), combo(s("circle", "cyan", .72, 0, "outline"), s("square", "cyan", .34)), combo(s("circle", "cyan", .72, 0, "outline"), s("triangle", "cyan", .34)), combo(s("square", "cyan", .72, 0, "outline"), s("circle", "cyan", .34)), combo(s("square", "cyan", .72, 0, "outline"), s("square", "cyan", .34)), combo(s("square", "cyan", .72, 0, "outline"), s("triangle", "cyan", .34)), combo(s("hex", "cyan", .72, 0, "outline"), s("circle", "cyan", .34)), combo(s("hex", "cyan", .72, 0, "outline"), s("square", "cyan", .34)), q],
    options: [combo(s("hex", "cyan", .72, 0, "outline"), s("circle", "cyan", .34)), combo(s("hex", "cyan", .72, 0, "outline"), s("triangle", "cyan", .34)), combo(s("square", "cyan", .72, 0, "outline"), s("triangle", "cyan", .34)), combo(s("hex", "cyan", .72, 0, "outline"), s("square", "cyan", .34))],
    answer: 1
  },
  {
    title: "Какой узор завершает сетку?",
    matrix: [s("circle", "amber", .62), s("circle", "amber2", .62), s("circle", "amber3", .62), s("square", "amber", .62), s("square", "amber2", .62), s("square", "amber3", .62), s("diamond", "amber", .62), s("diamond", "amber2", .62), q],
    options: [s("diamond", "amber2", .58), s("diamond", "amber3", .58), s("circle", "amber3", .58), s("diamond", "amber", .58)],
    answer: 1
  },
  {
    title: "Какая фигура следующая в ряду, где: 1-я = 1 точка, 2-я = 3 точки, 3-я = 6 точек, 4-я = 10 точек, 5-я = ?",
    prompt: { kind: "triDots", levels: [1, 2, 3, 4] },
    options: ["13 точек", "14 точек", "15 точек", "16 точек"],
    answer: 2
  },
  {
    title: "Сколько всего квадратов вы можете насчитать в сетке 2x2? (Считайте квадраты любого размера.)",
    prompt: { kind: "grid2" },
    options: ["4", "5", "6", "7"],
    answer: 1
  },
  {
    title: "Какой узор завершает сетку?",
    matrix: [s("hex", "magenta", .62), s("hex", "magenta", .62), s("hex", "magenta", .62), s("triangle", "magenta", .62, 0), s("triangle", "magenta", .62, 180), s("triangle", "magenta", .62, 0), s("star", "magenta", .62, -14), s("star", "magenta", .62, 14), q],
    options: [s("star", "magenta", .58, -14), s("star", "magenta", .58, 14), s("triangle", "magenta", .58), s("star", "magenta", .58, 0)],
    answer: 3
  }
];

let current = 0;
let selected = Array(questions.length).fill(null);
let keyBuffer = "";
const card = document.getElementById("questionCard");
const totalCount = document.getElementById("totalCount");
const answeredCount = document.getElementById("answeredCount");
const progressFill = document.getElementById("progressFill");
totalCount.textContent = questions.length;

function regularPoints(count, radius, rotate = 0) {
  const cx = 50;
  const cy = 50;
  return Array.from({ length: count }, (_, i) => {
    const a = ((Math.PI * 2 * i) / count) - Math.PI / 2 + (rotate * Math.PI / 180);
    return `${cx + Math.cos(a) * radius},${cy + Math.sin(a) * radius}`;
  }).join(" ");
}

function starPoints(radius, rotate = 0) {
  const cx = 50;
  const cy = 50;
  const inner = radius * 0.45;
  return Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? radius : inner;
    const a = (Math.PI * i / 5) - Math.PI / 2 + (rotate * Math.PI / 180);
    return `${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}`;
  }).join(" ");
}

function drawShape(desc, extra = "") {
  const color = COLORS[desc.color] || desc.color;
  const radius = 36 * (desc.size ?? 0.62);
  const fill = desc.style === "outline" || desc.style === "thin" ? "none" : color;
  const stroke = desc.style === "outline" || desc.style === "thin" ? color : "none";
  const sw = desc.style === "thin" ? 2 : desc.style === "outline" ? 4 : 0;
  const common = `fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" ${extra}`;
  const rot = desc.rotate ? ` transform="rotate(${desc.rotate} 50 50)"` : "";

  if (desc.shape === "circle") return `<circle cx="50" cy="50" r="${radius}" ${common}${rot}/>`;
  if (desc.shape === "square") {
    const side = radius * 1.78;
    return `<rect x="${50 - side / 2}" y="${50 - side / 2}" width="${side}" height="${side}" ${common}${rot}/>`;
  }
  if (desc.shape === "rect") {
    const w = radius * 2.25;
    const h = radius * 0.78;
    return `<rect x="${50 - w / 2}" y="${50 - h / 2}" width="${w}" height="${h}" ${common}${rot}/>`;
  }
  if (desc.shape === "triangle") return `<polygon points="${regularPoints(3, radius, desc.rotate || 0)}" ${common}/>`;
  if (desc.shape === "diamond") return `<polygon points="50,${50 - radius} ${50 + radius * .72},50 50,${50 + radius} ${50 - radius * .72},50" ${common}${rot}/>`;
  if (desc.shape === "hex") return `<polygon points="${regularPoints(6, radius, 30 + (desc.rotate || 0))}" ${common}/>`;
  if (desc.shape === "star") return `<polygon points="${starPoints(radius, desc.rotate || 0)}" ${common}/>`;
  if (desc.shape === "plus") {
    const a = radius * .48;
    const b = radius * 1.35;
    return `<path d="M ${50 - a} ${50 - b} H ${50 + a} V ${50 - a} H ${50 + b} V ${50 + a} H ${50 + a} V ${50 + b} H ${50 - a} V ${50 + a} H ${50 - b} V ${50 - a} H ${50 - a} Z" ${common}${rot}/>`;
  }
  if (desc.shape === "x") {
    return drawShape({ ...desc, shape: "plus", rotate: (desc.rotate || 0) + 45 }, extra);
  }
  return "";
}

function visual(desc) {
  if (!desc) return "";
  if (desc.kind === "missing") return `<div class="tile missing">?</div>`;
  if (typeof desc === "string") return desc;

  let body = "";
  if (desc.kind === "shape") {
    body = drawShape(desc);
  } else if (desc.kind === "combo") {
    body = drawShape(desc.outer) + drawShape(desc.inner);
  } else if (desc.kind === "pair") {
    body = `<g transform="translate(-18 0)">${drawShape(desc.left)}</g><g transform="translate(18 0)">${drawShape(desc.right)}</g>`;
  } else if (desc.kind === "row") {
    const xs = desc.count === 1 ? [50] : desc.count === 2 ? [35, 65] : [25, 50, 75];
    body = xs.map(x => `<g transform="translate(${x - 50} 0)">${drawShape({ kind: "shape", shape: desc.shape, color: desc.color, size: desc.size })}</g>`).join("");
  } else if (desc.kind === "triDots") {
    const groups = desc.levels.map((level, idx) => {
      const baseX = 18 + idx * 21;
      let dots = "";
      for (let rowIndex = 0; rowIndex < level; rowIndex++) {
        for (let col = 0; col <= rowIndex; col++) {
          dots += `<circle cx="${baseX + (col - rowIndex / 2) * 4.6}" cy="${30 + rowIndex * 6.4}" r="1.7" fill="${COLORS.ink}"/>`;
        }
      }
      return dots;
    }).join("");
    body = groups;
  } else if (desc.kind === "grid2") {
    body = `<rect x="26" y="18" width="48" height="48" fill="none" stroke="#334155" stroke-width="2.4" rx="1"/><line x1="50" y1="18" x2="50" y2="66" stroke="#334155" stroke-width="2.4"/><line x1="26" y1="42" x2="74" y2="42" stroke="#334155" stroke-width="2.4"/>`;
  }
  return `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">${body}</svg>`;
}

function updateTopbar() {
  const answered = selected.filter(v => v !== null).length;
  answeredCount.textContent = answered;
  progressFill.style.width = `${((current + 1) / questions.length) * 100}%`;
}

function render() {
  updateTopbar();
  const item = questions[current];
  const chosen = selected[current];
  const hasVisualOptions = typeof item.options[0] !== "string";
  const options = item.options.map((opt, idx) => {
    const isChosen = chosen === idx;
    const isCorrect = chosen !== null && idx === item.answer;
    const isWrong = isChosen && idx !== item.answer;
    const cls = ["option", isChosen ? "selected" : "", isCorrect ? "correct" : "", isWrong ? "wrong" : ""].filter(Boolean).join(" ");
    const inner = hasVisualOptions
      ? `<span class="option-key">${String.fromCharCode(65 + idx)}</span><div class="option-visual">${visual(opt)}</div>`
      : `<span class="option-key">${String.fromCharCode(65 + idx)}</span><span class="option-text">${opt}</span>`;
    return `<button class="${cls}" data-choice="${idx}" type="button">${inner}</button>`;
  }).join("");

  const matrix = item.matrix
    ? `<div class="visual-wrap"><div class="matrix">${item.matrix.map(v => v?.kind === "missing" ? visual(v) : `<div class="tile">${visual(v)}</div>`).join("")}</div></div>`
    : "";
  const prompt = item.prompt ? `<div class="visual-wrap"><div class="prompt-visual">${visual(item.prompt)}</div></div>` : "";

  card.innerHTML = `
    <div class="question">
      <h2 class="question-title"><span class="question-index">${current + 1}.</span><span>${item.title}</span></h2>
      ${matrix}
      ${prompt}
      <div class="options ${hasVisualOptions ? "" : "text-options"}">${options}</div>
    </div>
    <div class="footer">
      <div class="keys">Нажмите <kbd>A</kbd> - <kbd>D</kbd> или используйте стрелки</div>
      <div class="nav">
        <button class="secondary" id="prevBtn" type="button" ${current === 0 ? "disabled" : ""}>Назад</button>
        <button id="nextBtn" type="button">${current === questions.length - 1 ? "Финиш" : "Далее"}</button>
      </div>
    </div>
  `;

  card.querySelectorAll("[data-choice]").forEach(btn => {
    btn.addEventListener("click", () => choose(Number(btn.dataset.choice)));
  });
  document.getElementById("prevBtn").addEventListener("click", () => move(-1));
  document.getElementById("nextBtn").addEventListener("click", () => current === questions.length - 1 ? showResult() : move(1));
}

function choose(idx, fromSpirit = false) {
  selected[current] = idx;
  render();
  if (fromSpirit) showToast("Spirit выбрал правильный ответ");
}

function move(delta) {
  current = Math.max(0, Math.min(questions.length - 1, current + delta));
  render();
}

function showResult() {
  const score = questions.reduce((sum, item, idx) => sum + (selected[idx] === item.answer ? 1 : 0), 0);
  const percent = Math.round(score / questions.length * 100);
  const review = questions.map((item, idx) => {
    const ok = selected[idx] === item.answer;
    return `<span class="${ok ? "ok" : "bad"}">${idx + 1}${ok ? "" : `: ${String.fromCharCode(65 + item.answer)}`}</span>`;
  }).join("");
  card.innerHTML = `
    <div class="result">
      <h2>${score}/${questions.length}</h2>
      <p>Результат: ${percent}%. В красных ячейках указан правильный вариант для вопросов, где ответ не совпал или был пропущен.</p>
      <div class="review">${review}</div>
      <button class="restart" id="restartBtn" type="button">Пройти заново</button>
    </div>
  `;
  progressFill.style.width = "100%";
  document.getElementById("restartBtn").addEventListener("click", () => {
    current = 0;
    selected = Array(questions.length).fill(null);
    render();
  });
}

function showToast(text) {
  let toast = document.querySelector(".spirit-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "spirit-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1300);
}

document.addEventListener("keydown", event => {
  if (window.__spiritLegacyDisabled) return;
  const key = event.key.toLowerCase();
  if (/^[a-zа-я]$/.test(key)) {
    keyBuffer = (keyBuffer + key).slice(-12);
    if (keyBuffer.endsWith("spirit")) {
      choose(questions[current].answer, true);
      keyBuffer = "";
      return;
    }
  }

  if (["a", "b", "c", "d", "ф", "и", "с", "в"].includes(key)) {
    const map = { a: 0, b: 1, c: 2, d: 3, "ф": 0, "и": 1, "с": 2, "в": 3 };
    choose(map[key]);
  } else if (event.key === "ArrowRight") {
    current === questions.length - 1 ? showResult() : move(1);
  } else if (event.key === "ArrowLeft") {
    move(-1);
  }
});

render();

(() => {
  window.__spiritLegacyDisabled = true;
  const app = {
    mode: "start",
    age: 25,
    current: 0,
    answers: Array(questions.length).fill(null),
    skipped: new Set(),
    startedAt: 0,
    duration: 0,
    timer: null
  };

  const canonicalQuestions = [
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [s("circle", "blue", .62), s("circle", "blue", .46), s("circle", "blue", .30), s("square", "blue", .62), s("square", "blue", .46), s("square", "blue", .30), s("triangle", "blue", .62), s("triangle", "blue", .46), q],
      options: [s("triangle", "blue", .62), s("circle", "blue", .30), s("triangle", "blue", .30), s("square", "blue", .30)],
      answer: 2,
      difficulty: 2
    },
    {
      title: "Какой элемент завершает цветовую матрицу?",
      matrix: [s("circle", "red", .52), s("circle", "blue", .52), s("circle", "green", .52), s("circle", "blue", .52), s("circle", "green", .52), s("circle", "red", .52), s("circle", "green", .52), s("circle", "red", .52), q],
      options: [s("circle", "blue", .52), s("circle", "red", .52), s("circle", "green", .52), s("circle", "amber", .52)],
      answer: 0,
      difficulty: 2
    },
    {
      title: "Какой элемент сохраняет одновременно цикл формы, цвета и размера?",
      matrix: [s("circle", "red", .38), s("square", "blue", .38), s("triangle", "green", .38), s("square", "green", .54), s("triangle", "red", .54), s("circle", "blue", .54), s("triangle", "blue", .70), s("circle", "green", .70), q],
      options: [s("triangle", "red", .70), s("square", "red", .70), s("circle", "red", .70), s("square", "green", .70)],
      answer: 1,
      difficulty: 3
    },
    {
      title: "Какой элемент завершает переход заливки по столбцам?",
      matrix: [s("circle", "cyan", .60), s("circle", "cyan", .56, 0, "outline"), s("circle", "lightCyan", .52, 0, "thin"), s("square", "cyan", .60), s("square", "cyan", .56, 0, "outline"), s("square", "lightCyan", .52, 0, "thin"), s("hex", "cyan", .60), s("hex", "cyan", .56, 0, "outline"), q],
      options: [s("hex", "lightCyan", .52, 0, "thin"), s("hex", "cyan", .60), s("circle", "lightCyan", .52, 0, "thin"), s("hex", "cyan", .56, 0, "outline")],
      answer: 0,
      difficulty: 3
    },
    {
      title: "Какой элемент продолжает угловой сдвиг в третьей строке?",
      matrix: [s("triangle", "purple", .58, 0), s("triangle", "purple", .58, 90), s("triangle", "purple", .58, 180), s("diamond", "purple", .58, 0), s("diamond", "purple", .58, 45), s("diamond", "purple", .58, 90), s("plus", "purple", .56, 0), s("plus", "purple", .56, 15), q],
      options: [s("plus", "purple", .56, 45), s("plus", "purple", .56, 0), s("diamond", "purple", .56, 30), s("plus", "purple", .56, 30)],
      answer: 3,
      difficulty: 3
    },
    {
      title: "Какой набор фигур завершает третий ряд?",
      matrix: [row("circle", "red", 1), row("circle", "red", 2), row("circle", "red", 3), row("square", "blue", 1), row("square", "blue", 2), row("square", "blue", 3), row("diamond", "green", 1), row("diamond", "green", 2), q],
      options: [row("diamond", "green", 3), row("diamond", "blue", 3), row("circle", "green", 3), row("diamond", "green", 2)],
      answer: 0,
      difficulty: 3
    },
    {
      title: "В каждой строке третий элемент объединяет первые два. Что пропущено?",
      matrix: [s("circle", "blue", .52), s("square", "red", .48), combo(s("circle", "blue", .52), s("square", "red", .30)), s("triangle", "green", .52), s("diamond", "red", .46), combo(s("triangle", "green", .52), s("diamond", "red", .28)), s("star", "blue", .54), s("hex", "red", .48), q],
      options: [combo(s("hex", "blue", .52), s("star", "red", .28)), s("star", "red", .54), combo(s("hex", "red", .52), s("hex", "blue", .28)), combo(s("star", "blue", .54), s("hex", "red", .30))],
      answer: 3,
      difficulty: 4
    },
    {
      title: "Внешняя форма задается строкой, внутренняя - столбцом. Что внизу справа?",
      matrix: [combo(s("circle", "ink", .70, 0, "outline"), s("circle", "purple", .28)), combo(s("circle", "ink", .70, 0, "outline"), s("square", "purple", .28)), combo(s("circle", "ink", .70, 0, "outline"), s("triangle", "purple", .28)), combo(s("square", "ink", .70, 0, "outline"), s("circle", "purple", .28)), combo(s("square", "ink", .70, 0, "outline"), s("square", "purple", .28)), combo(s("square", "ink", .70, 0, "outline"), s("triangle", "purple", .28)), combo(s("triangle", "ink", .74, 0, "outline"), s("circle", "purple", .28)), combo(s("triangle", "ink", .74, 0, "outline"), s("square", "purple", .28)), q],
      options: [combo(s("triangle", "ink", .74, 0, "outline"), s("circle", "purple", .28)), combo(s("square", "ink", .70, 0, "outline"), s("triangle", "purple", .28)), combo(s("triangle", "ink", .74, 0, "outline"), s("triangle", "purple", .28)), combo(s("circle", "ink", .70, 0, "outline"), s("triangle", "purple", .28))],
      answer: 2,
      difficulty: 3
    },
    {
      title: "Какой элемент завершает пересечение формы, цвета и толщины?",
      matrix: [s("circle", "red", .54), s("circle", "blue", .54), s("circle", "green", .54), s("square", "red", .52, 0, "outline"), s("square", "blue", .52, 0, "outline"), s("square", "green", .52, 0, "outline"), s("triangle", "red", .50, 0, "thin"), s("triangle", "blue", .50, 0, "thin"), q],
      options: [s("triangle", "green", .50, 0, "thin"), s("square", "green", .52, 0, "thin"), s("triangle", "blue", .50), s("circle", "green", .54, 0, "thin")],
      answer: 0,
      difficulty: 4
    },
    {
      title: "Какой элемент завершает циклическую перестановку?",
      matrix: [s("circle", "amber", .60), s("square", "amber2", .52), s("triangle", "amber3", .52), s("square", "amber2", .52), s("triangle", "amber3", .52), s("circle", "amber", .60), s("triangle", "amber3", .52), s("circle", "amber", .60), q],
      options: [s("triangle", "amber3", .52), s("square", "amber2", .52), s("circle", "amber", .60), s("diamond", "amber2", .52)],
      answer: 1,
      difficulty: 3
    },
    { title: "Какое число продолжает ряд: 6, 10, 18, 34, 66, ?", options: ["112", "128", "130", "134"], answer: 2, difficulty: 3 },
    { title: "Какое число продолжает ряд: 3, 4, 8, 17, 33, 58, ?", options: ["83", "89", "94", "101"], answer: 2, difficulty: 4 },
    {
      title: "Какой поворот завершает матрицу?",
      matrix: [s("triangle", "green", .58, 0), s("triangle", "green", .58, 90), s("triangle", "green", .58, 180), s("triangle", "green", .58, 45), s("triangle", "green", .58, 135), s("triangle", "green", .58, 225), s("triangle", "green", .58, 90), s("triangle", "green", .58, 180), q],
      options: [s("triangle", "green", .58, 0), s("triangle", "green", .58, 225), s("triangle", "green", .58, 270), s("triangle", "green", .58, 90)],
      answer: 2,
      difficulty: 4
    },
    {
      title: "Какой элемент завершает одновременный сдвиг цветов и фигур?",
      matrix: [s("circle", "red", .50), s("square", "green", .50), s("triangle", "blue", .50), s("triangle", "green", .50), s("circle", "blue", .50), s("square", "red", .50), s("square", "blue", .50), s("triangle", "red", .50), q],
      options: [s("circle", "green", .50), s("square", "green", .50), s("circle", "red", .50), s("triangle", "green", .50)],
      answer: 0,
      difficulty: 4
    },
    {
      title: "Какой составной элемент завершает третью строку?",
      matrix: [s("circle", "cyan", .52), s("diamond", "red", .42), combo(s("circle", "cyan", .52), s("diamond", "red", .26)), s("square", "cyan", .52), s("triangle", "red", .42), combo(s("square", "cyan", .52), s("triangle", "red", .26)), s("hex", "cyan", .52), s("plus", "red", .42), q],
      options: [combo(s("hex", "cyan", .52), s("plus", "red", .26)), combo(s("plus", "cyan", .52), s("hex", "red", .26)), combo(s("hex", "red", .52), s("plus", "cyan", .26)), combo(s("square", "cyan", .52), s("plus", "red", .26))],
      answer: 0,
      difficulty: 4
    },
    {
      title: "Какой элемент завершает уменьшение и смену контура?",
      matrix: [s("star", "purple", .64), s("star", "purple", .54, 0, "outline"), s("star", "purple", .42, 0, "thin"), s("diamond", "purple", .64), s("diamond", "purple", .54, 18, "outline"), s("diamond", "purple", .42, 90, "thin"), s("plus", "purple", .64), s("x", "purple", .54, 0, "outline"), q],
      options: [s("plus", "purple", .42), s("x", "purple", .48, 0, "outline"), s("plus", "purple", .42, 0, "thin"), s("star", "purple", .42, 0, "thin")],
      answer: 2,
      difficulty: 4
    },
    {
      title: "Какой элемент завершает чередование количества?",
      matrix: [row("circle", "red", 3), row("circle", "red", 2), row("circle", "red", 1), row("square", "blue", 3), row("square", "blue", 2), row("square", "blue", 1), row("triangle", "green", 3), row("triangle", "green", 2), q],
      options: [row("triangle", "green", 2), row("triangle", "blue", 1), s("circle", "green", .34), row("triangle", "green", 1)],
      answer: 3,
      difficulty: 3
    },
    {
      title: "Какой внутренний цвет и внешняя форма завершают сетку?",
      matrix: [combo(s("circle", "ink", .70, 0, "outline"), s("circle", "red", .28)), combo(s("square", "ink", .70, 0, "outline"), s("square", "blue", .28)), combo(s("triangle", "ink", .70, 0, "outline"), s("triangle", "green", .28)), combo(s("square", "ink", .70, 0, "outline"), s("circle", "green", .28)), combo(s("triangle", "ink", .70, 0, "outline"), s("square", "red", .28)), combo(s("circle", "ink", .70, 0, "outline"), s("triangle", "blue", .28)), combo(s("triangle", "ink", .70, 0, "outline"), s("circle", "blue", .28)), combo(s("circle", "ink", .70, 0, "outline"), s("square", "green", .28)), q],
      options: [combo(s("square", "ink", .70, 0, "outline"), s("triangle", "red", .28)), combo(s("triangle", "ink", .70, 0, "outline"), s("triangle", "red", .28)), combo(s("square", "ink", .70, 0, "outline"), s("circle", "red", .28)), combo(s("circle", "ink", .70, 0, "outline"), s("triangle", "red", .28))],
      answer: 0,
      difficulty: 5
    },
    { title: "Какое число продолжает ряд: 2, 3, 5, 9, 17, 33, ?", options: ["49", "57", "65", "71"], answer: 2, difficulty: 3 },
    {
      title: "Какой элемент завершает двойной поворот?",
      matrix: [s("diamond", "green", .58, 0), s("diamond", "green", .58, 45), s("diamond", "green", .58, 90), s("diamond", "red", .58, 45), s("diamond", "red", .58, 90), s("diamond", "red", .58, 135), s("diamond", "blue", .58, 90), s("diamond", "blue", .58, 135), q],
      options: [s("diamond", "blue", .58, 90), s("diamond", "blue", .58, 180), s("diamond", "red", .58, 180), s("diamond", "green", .58, 135)],
      answer: 1,
      difficulty: 4
    },
    { title: "Какое число продолжает ряд Фибоначчи: 1, 1, 2, 3, 5, 8, ?", options: ["11", "12", "13", "15"], answer: 2, difficulty: 2 },
    {
      title: "Какой элемент завершает матрицу из пар?",
      matrix: [combo(s("circle", "blue", .50), s("square", "red", .26)), combo(s("square", "red", .50), s("triangle", "green", .26)), combo(s("triangle", "green", .50), s("circle", "blue", .26)), combo(s("square", "red", .50), s("circle", "blue", .26)), combo(s("triangle", "green", .50), s("square", "red", .26)), combo(s("circle", "blue", .50), s("triangle", "green", .26)), combo(s("triangle", "green", .50), s("square", "red", .26)), combo(s("circle", "blue", .50), s("triangle", "green", .26)), q],
      options: [combo(s("square", "red", .50), s("circle", "blue", .26)), combo(s("circle", "blue", .50), s("square", "red", .26)), combo(s("triangle", "green", .50), s("circle", "blue", .26)), combo(s("square", "green", .50), s("circle", "red", .26))],
      answer: 0,
      difficulty: 5
    },
    { title: "Сколько всего квадратов в сетке 3x3, если считать квадраты любого размера?", options: ["9", "12", "14", "16"], answer: 2, difficulty: 3 },
    {
      title: "Какой элемент получает форму слева и цвет из центра строки?",
      matrix: [s("circle", "red", .52), s("square", "blue", .52), s("circle", "blue", .52), s("triangle", "green", .52), s("diamond", "red", .52), s("triangle", "red", .52), s("hex", "blue", .52), s("plus", "green", .52), q],
      options: [s("plus", "blue", .52), s("hex", "green", .52), s("hex", "blue", .52), s("diamond", "green", .52)],
      answer: 1,
      difficulty: 4
    },
    { title: "Какое число продолжает ряд: 5, 7, 11, 19, 35, ?", options: ["51", "59", "67", "71"], answer: 2, difficulty: 4 },
    {
      title: "Какой элемент завершает розовую матрицу поворотов?",
      matrix: [s("star", "pink", .58, 0), s("star", "pink", .58, -18), s("star", "pink", .58, 18), s("hex", "pink", .58, 30), s("hex", "pink", .58, 0), s("hex", "pink", .58, 30), s("plus", "pink", .58, 0), s("plus", "pink", .58, 14), q],
      options: [s("plus", "pink", .54, 35), s("x", "pink", .54), s("plus", "pink", .54, -20), s("plus", "pink", .54, 14)],
      answer: 3,
      difficulty: 4
    },
    { title: "Аналогия: ЛЕЗВИЕ относится к РЕЗАТЬ так же, как ЛИНЗА относится к ...", options: ["измерять", "фокусировать", "сшивать", "охлаждать"], answer: 1, difficulty: 2 },
    {
      title: "Какой оттенок завершает закономерность строк и столбцов?",
      matrix: [s("circle", "amber", .58), s("circle", "amber2", .58), s("circle", "amber3", .58), s("square", "amber", .58), s("square", "amber2", .58), s("square", "amber3", .58), s("diamond", "amber", .58), s("diamond", "amber2", .58), q],
      options: [s("diamond", "amber2", .54), s("diamond", "amber3", .54), s("circle", "amber3", .54), s("diamond", "amber", .54)],
      answer: 1,
      difficulty: 3
    },
    {
      title: "Какой составной элемент завершает внешнюю и внутреннюю последовательность?",
      matrix: [combo(s("circle", "cyan", .70, 0, "outline"), s("circle", "cyan", .30)), combo(s("circle", "cyan", .70, 0, "outline"), s("square", "cyan", .30)), combo(s("circle", "cyan", .70, 0, "outline"), s("triangle", "cyan", .30)), combo(s("square", "cyan", .70, 0, "outline"), s("circle", "cyan", .30)), combo(s("square", "cyan", .70, 0, "outline"), s("square", "cyan", .30)), combo(s("square", "cyan", .70, 0, "outline"), s("triangle", "cyan", .30)), combo(s("hex", "cyan", .70, 0, "outline"), s("circle", "cyan", .30)), combo(s("hex", "cyan", .70, 0, "outline"), s("square", "cyan", .30)), q],
      options: [combo(s("hex", "cyan", .70, 0, "outline"), s("circle", "cyan", .30)), combo(s("hex", "cyan", .70, 0, "outline"), s("triangle", "cyan", .30)), combo(s("square", "cyan", .70, 0, "outline"), s("triangle", "cyan", .30)), combo(s("hex", "cyan", .70, 0, "outline"), s("square", "cyan", .30))],
      answer: 1,
      difficulty: 4
    },
    {
      title: "Какая фигура следующая в ряду: 1-я = 1 точка, 2-я = 3, 3-я = 6, 4-я = 10, 5-я = ?",
      prompt: { kind: "triDots", levels: [1, 2, 3, 4] },
      options: ["13 точек", "14 точек", "15 точек", "16 точек"],
      answer: 2,
      difficulty: 2
    },
    {
      title: "Какой элемент завершает финальную симметрию?",
      matrix: [s("hex", "magenta", .58), s("hex", "magenta", .58), s("hex", "magenta", .58), s("triangle", "magenta", .58, 0), s("triangle", "magenta", .58, 180), s("triangle", "magenta", .58, 0), s("star", "magenta", .58, -14), s("star", "magenta", .58, 14), q],
      options: [s("star", "magenta", .54, -14), s("star", "magenta", .54, 14), s("triangle", "magenta", .54), s("star", "magenta", .54, 0)],
      answer: 3,
      difficulty: 4
    },
    {
      title: "Какой элемент завершает диагональный сдвиг?",
      matrix: [s("circle", "red", .48), s("square", "blue", .48), s("triangle", "green", .48), s("square", "blue", .48, 45), s("triangle", "green", .48, 45), s("circle", "red", .48, 45), s("triangle", "green", .48, 90), s("circle", "red", .48, 90), q],
      options: [s("square", "blue", .48, 90), s("triangle", "green", .48, 90), s("circle", "red", .48, 90), s("square", "blue", .48, 45)],
      answer: 0,
      difficulty: 4
    },
    { title: "Аналогия: КЛЮЧ относится к ЗАМКУ так же, как ПАРОЛЬ относится к ...", options: ["доступу", "экрану", "печати", "архиву"], answer: 0, difficulty: 2 },
    {
      title: "Какой элемент завершает матрицу направления?",
      matrix: [s("triangle", "purple", .56, 0), s("triangle", "purple", .56, 45), s("triangle", "purple", .56, 90), s("hex", "purple", .56, 0), s("hex", "purple", .56, 45), s("hex", "purple", .56, 90), s("star", "purple", .56, 0), s("star", "purple", .56, 45), q],
      options: [s("star", "purple", .56, 90), s("hex", "purple", .56, 135), s("triangle", "purple", .56, 90), s("star", "purple", .56, 45)],
      answer: 0,
      difficulty: 4
    },
    { title: "Какое число продолжает ряд: 4, 9, 19, 39, 79, ?", options: ["119", "139", "159", "169"], answer: 2, difficulty: 3 }
  ];

  questions.splice(0, questions.length, ...canonicalQuestions);

  const stageMap = {
    0: 1, 1: 1, 2: 1, 9: 1, 16: 1, 20: 1, 26: 1, 29: 1, 32: 1,
    3: 2, 4: 2, 5: 2, 10: 2, 18: 2, 22: 2, 23: 2, 27: 2, 34: 2,
    6: 3, 7: 3, 8: 3, 11: 3, 12: 3, 13: 3, 14: 3, 15: 3, 19: 3,
    17: 4, 21: 4, 24: 4, 25: 4, 28: 4, 30: 4, 31: 4, 33: 4
  };

  questions.forEach((item, index) => {
    item.stage = stageMap[index] || 2;
  });
  questions.sort((a, b) => (a.stage - b.stage) || (a.difficulty - b.difficulty));

  const hardQuestions = [
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [s("circle", "blue", .68), s("circle", "blue", .48), s("circle", "blue", .32), s("square", "blue", .68), s("square", "blue", .48), s("square", "blue", .32), s("triangle", "blue", .68), s("triangle", "blue", .48), q],
      options: [s("triangle", "blue", .32), s("triangle", "blue", .48), s("circle", "blue", .32), s("square", "blue", .32)],
      answer: 0,
      difficulty: 1
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [s("circle", "red", .56), s("circle", "blue", .56), s("circle", "green", .56), s("square", "blue", .56), s("square", "green", .56), s("square", "red", .56), s("triangle", "green", .56), s("triangle", "red", .56), q],
      options: [s("triangle", "red", .56), s("triangle", "blue", .56), s("triangle", "green", .56), s("circle", "blue", .56)],
      answer: 1,
      difficulty: 1
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [s("triangle", "purple", .56, 0), s("triangle", "purple", .56, 45), s("triangle", "purple", .56, 90), s("square", "purple", .56, 45), s("square", "purple", .56, 90), s("square", "purple", .56, 135), s("diamond", "purple", .56, 90), s("diamond", "purple", .56, 135), q],
      options: [s("diamond", "purple", .56, 180), s("diamond", "purple", .56, 225), s("triangle", "purple", .56, 180), s("diamond", "purple", .56, 135)],
      answer: 0,
      difficulty: 1
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [combo(s("circle", "ink", .66, 0, "outline"), s("star", "red", .26)), combo(s("circle", "ink", .66, 0, "outline"), s("diamond", "blue", .26)), combo(s("circle", "ink", .66, 0, "outline"), s("plus", "green", .26)), combo(s("square", "ink", .66, 0, "outline"), s("star", "blue", .26)), combo(s("square", "ink", .66, 0, "outline"), s("diamond", "green", .26)), combo(s("square", "ink", .66, 0, "outline"), s("plus", "red", .26)), combo(s("triangle", "ink", .66, 0, "outline"), s("star", "green", .26)), combo(s("triangle", "ink", .66, 0, "outline"), s("diamond", "red", .26)), q],
      options: [combo(s("triangle", "ink", .66, 0, "outline"), s("plus", "blue", .26)), combo(s("triangle", "ink", .66, 0, "outline"), s("plus", "green", .26)), combo(s("square", "ink", .66, 0, "outline"), s("plus", "blue", .26)), combo(s("triangle", "ink", .66, 0, "outline"), s("star", "blue", .26))],
      answer: 0,
      difficulty: 2
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [row("circle", "red", 1), row("circle", "red", 2), row("circle", "red", 3), row("square", "blue", 1), row("square", "blue", 2), row("square", "blue", 3), row("triangle", "green", 1), row("triangle", "green", 2), q],
      options: [row("triangle", "green", 3), row("triangle", "blue", 3), row("circle", "green", 3), row("triangle", "green", 2)],
      answer: 0,
      difficulty: 2
    },
    {
      title: "Какое число продолжает ряд: 2, 6, 12, 20, 30, ?",
      options: ["38", "40", "42", "44"],
      answer: 2,
      difficulty: 1
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [s("circle", "red", .54), s("circle", "red", .54, 0, "outline"), s("circle", "red", .54, 0, "thin"), s("square", "blue", .54), s("square", "blue", .54, 0, "outline"), s("square", "blue", .54, 0, "thin"), s("triangle", "green", .54), s("triangle", "green", .54, 0, "outline"), q],
      options: [s("triangle", "green", .54, 0, "thin"), s("triangle", "blue", .54, 0, "thin"), s("square", "green", .54, 0, "thin"), s("circle", "green", .54, 0, "thin")],
      answer: 0,
      difficulty: 1
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [s("circle", "red", .52), s("square", "green", .52), s("triangle", "blue", .52), s("square", "blue", .52), s("triangle", "red", .52), s("circle", "green", .52), s("triangle", "green", .52), s("circle", "blue", .52), q],
      options: [s("square", "red", .52), s("square", "blue", .52), s("triangle", "red", .52), s("circle", "red", .52)],
      answer: 0,
      difficulty: 2
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [pair(s("circle", "red", .46), s("star", "blue", .32)), pair(s("circle", "red", .46), s("diamond", "green", .32)), pair(s("circle", "red", .46), s("plus", "red", .32)), pair(s("square", "blue", .46), s("star", "green", .32)), pair(s("square", "blue", .46), s("diamond", "red", .32)), pair(s("square", "blue", .46), s("plus", "blue", .32)), pair(s("triangle", "green", .46), s("star", "red", .32)), pair(s("triangle", "green", .46), s("diamond", "blue", .32)), q],
      options: [pair(s("triangle", "green", .46), s("plus", "green", .32)), pair(s("triangle", "green", .46), s("plus", "blue", .32)), pair(s("triangle", "blue", .46), s("plus", "green", .32)), pair(s("square", "green", .46), s("plus", "green", .32))],
      answer: 0,
      difficulty: 2
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [s("triangle", "green", .56, 0), s("triangle", "green", .56, 45), s("triangle", "green", .56, 90), s("triangle", "green", .56, 90), s("triangle", "green", .56, 135), s("triangle", "green", .56, 180), s("triangle", "green", .56, 180), s("triangle", "green", .56, 225), q],
      options: [s("triangle", "green", .56, 225), s("triangle", "green", .56, 270), s("triangle", "green", .56, 180), s("triangle", "green", .56, 315)],
      answer: 1,
      difficulty: 2
    },
    {
      title: "Какое число продолжает ряд: 3, 8, 18, 38, 78, ?",
      options: ["128", "138", "158", "168"],
      answer: 2,
      difficulty: 2
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [s("star", "purple", .60, 0), s("star", "purple", .60, 45), s("star", "purple", .60, 90), s("hex", "purple", .60, 45), s("hex", "purple", .60, 90), s("hex", "purple", .60, 135), s("plus", "purple", .60, 90), s("plus", "purple", .60, 135), q],
      options: [s("plus", "purple", .60, 180), s("plus", "purple", .60, 225), s("plus", "purple", .60, 135), s("x", "purple", .60, 180)],
      answer: 0,
      difficulty: 2
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [combo(s("circle", "red", .50), s("star", "blue", .24)), combo(s("circle", "red", .50), s("diamond", "green", .24)), combo(s("circle", "red", .50), s("plus", "red", .24)), combo(s("square", "blue", .50), s("star", "green", .24)), combo(s("square", "blue", .50), s("diamond", "red", .24)), combo(s("square", "blue", .50), s("plus", "blue", .24)), combo(s("triangle", "green", .50), s("star", "red", .24)), combo(s("triangle", "green", .50), s("diamond", "blue", .24)), q],
      options: [combo(s("triangle", "green", .50), s("plus", "green", .24)), combo(s("triangle", "green", .50), s("plus", "blue", .24)), combo(s("square", "green", .50), s("plus", "green", .24)), combo(s("triangle", "blue", .50), s("plus", "green", .24))],
      answer: 0,
      difficulty: 3
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [pair(s("circle", "red", .42), s("square", "blue", .42)), pair(s("circle", "red", .48), s("diamond", "green", .36)), pair(s("circle", "red", .54), s("plus", "red", .30)), pair(s("square", "blue", .42), s("square", "blue", .42)), pair(s("square", "blue", .48), s("diamond", "green", .36)), pair(s("square", "blue", .54), s("plus", "red", .30)), pair(s("triangle", "green", .42), s("square", "blue", .42)), pair(s("triangle", "green", .48), s("diamond", "green", .36)), q],
      options: [pair(s("triangle", "green", .54), s("plus", "red", .30)), pair(s("triangle", "green", .54), s("plus", "blue", .30)), pair(s("triangle", "blue", .54), s("plus", "red", .30)), pair(s("square", "green", .54), s("plus", "red", .30))],
      answer: 0,
      difficulty: 3
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [s("circle", "blue", .60, 0), s("square", "green", .56, 45), s("triangle", "red", .52, 90), s("circle", "green", .56, 45), s("square", "red", .52, 90), s("triangle", "blue", .48, 135), s("circle", "red", .52, 90), s("square", "blue", .48, 135), q],
      options: [s("triangle", "green", .44, 180), s("triangle", "blue", .44, 180), s("square", "green", .44, 180), s("circle", "green", .44, 180)],
      answer: 0,
      difficulty: 3
    },
    {
      title: "Какое число продолжает ряд: 5, 9, 17, 33, 65, ?",
      options: ["97", "129", "131", "133"],
      answer: 1,
      difficulty: 2
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [combo(s("star", "red", .52), s("circle", "blue", .24)), combo(s("star", "red", .52, 0, "outline"), s("square", "green", .24)), combo(s("star", "red", .52, 0, "thin"), s("triangle", "red", .24)), combo(s("hex", "blue", .52), s("circle", "green", .24)), combo(s("hex", "blue", .52, 0, "outline"), s("square", "red", .24)), combo(s("hex", "blue", .52, 0, "thin"), s("triangle", "blue", .24)), combo(s("plus", "green", .52), s("circle", "red", .24)), combo(s("plus", "green", .52, 0, "outline"), s("square", "blue", .24)), q],
      options: [combo(s("plus", "green", .52, 0, "thin"), s("triangle", "green", .24)), combo(s("plus", "blue", .52, 0, "thin"), s("triangle", "green", .24)), combo(s("star", "green", .52, 0, "thin"), s("triangle", "green", .24)), combo(s("plus", "green", .52, 0, "thin"), s("circle", "green", .24))],
      answer: 0,
      difficulty: 3
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [pair(s("circle", "red", .42), s("star", "blue", .30)), pair(s("circle", "red", .50), s("diamond", "green", .34)), pair(s("circle", "red", .58), s("plus", "red", .38)), pair(s("square", "blue", .42), s("star", "green", .30)), pair(s("square", "blue", .50), s("diamond", "red", .34)), pair(s("square", "blue", .58), s("plus", "blue", .38)), pair(s("triangle", "green", .42), s("star", "red", .30)), pair(s("triangle", "green", .50), s("diamond", "blue", .34)), q],
      options: [pair(s("triangle", "green", .58), s("plus", "green", .38)), pair(s("triangle", "green", .58), s("plus", "blue", .38)), pair(s("triangle", "blue", .58), s("plus", "green", .38)), pair(s("square", "green", .58), s("plus", "green", .38))],
      answer: 0,
      difficulty: 3
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [combo(s("circle", "cyan", .60), s("star", "red", .24)), combo(s("square", "cyan", .60), s("diamond", "red", .24)), combo(s("triangle", "cyan", .60), s("plus", "red", .24)), combo(s("square", "cyan", .54, 45), s("star", "blue", .24)), combo(s("triangle", "cyan", .54, 45), s("diamond", "blue", .24)), combo(s("circle", "cyan", .54, 45), s("plus", "blue", .24)), combo(s("triangle", "cyan", .48, 90), s("star", "green", .24)), combo(s("circle", "cyan", .48, 90), s("diamond", "green", .24)), q],
      options: [combo(s("square", "cyan", .48, 90), s("plus", "green", .24)), combo(s("circle", "cyan", .48, 90), s("plus", "green", .24)), combo(s("square", "cyan", .48, 90), s("star", "green", .24)), combo(s("triangle", "cyan", .48, 90), s("plus", "green", .24))],
      answer: 0,
      difficulty: 4
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [combo(s("circle", "red", .54, 0, "solid"), s("square", "blue", .24)), combo(s("circle", "red", .54, 0, "outline"), s("diamond", "green", .24)), combo(s("circle", "red", .54, 0, "thin"), s("plus", "red", .24)), combo(s("square", "blue", .54, 0, "solid"), s("square", "blue", .24)), combo(s("square", "blue", .54, 0, "outline"), s("diamond", "green", .24)), combo(s("square", "blue", .54, 0, "thin"), s("plus", "red", .24)), combo(s("triangle", "green", .54, 0, "solid"), s("square", "blue", .24)), combo(s("triangle", "green", .54, 0, "outline"), s("diamond", "green", .24)), q],
      options: [combo(s("triangle", "green", .54, 0, "thin"), s("plus", "green", .24)), combo(s("triangle", "green", .54, 0, "thin"), s("plus", "blue", .24)), combo(s("triangle", "blue", .54, 0, "thin"), s("plus", "green", .24)), combo(s("square", "green", .54, 0, "thin"), s("plus", "green", .24))],
      answer: 0,
      difficulty: 4
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [s("star", "purple", .62, 0), s("star", "purple", .62, 45), s("star", "purple", .62, 90), s("hex", "purple", .62, 45), s("hex", "purple", .62, 90), s("hex", "purple", .62, 135), s("plus", "purple", .62, 90), s("plus", "purple", .62, 135), q],
      options: [s("plus", "purple", .62, 180), s("plus", "purple", .62, 225), s("plus", "purple", .62, 135), s("x", "purple", .62, 180)],
      answer: 0,
      difficulty: 4
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [combo(s("circle", "red", .50), s("star", "blue", .24)), combo(s("square", "blue", .50), s("diamond", "green", .24)), combo(s("triangle", "green", .50), s("plus", "red", .24)), combo(s("square", "blue", .46, 45), s("star", "green", .24)), combo(s("triangle", "green", .46, 45), s("diamond", "red", .24)), combo(s("circle", "red", .46, 45), s("plus", "blue", .24)), combo(s("triangle", "green", .42, 90), s("star", "red", .24)), combo(s("circle", "red", .42, 90), s("diamond", "blue", .24)), q],
      options: [combo(s("square", "blue", .42, 90), s("plus", "green", .24)), combo(s("square", "blue", .42, 90), s("plus", "red", .24)), combo(s("triangle", "green", .42, 90), s("plus", "green", .24)), combo(s("circle", "blue", .42, 90), s("plus", "green", .24))],
      answer: 0,
      difficulty: 4
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [pair(s("circle", "red", .42), s("square", "blue", .42)), pair(s("circle", "red", .48), s("diamond", "green", .36)), pair(s("circle", "red", .54), s("plus", "red", .30)), pair(s("square", "blue", .42), s("square", "blue", .42)), pair(s("square", "blue", .48), s("diamond", "green", .36)), pair(s("square", "blue", .54), s("plus", "red", .30)), pair(s("triangle", "green", .42), s("square", "blue", .42)), pair(s("triangle", "green", .48), s("diamond", "green", .36)), q],
      options: [pair(s("triangle", "green", .54), s("plus", "red", .30)), pair(s("triangle", "green", .54), s("plus", "blue", .30)), pair(s("triangle", "blue", .54), s("plus", "red", .30)), pair(s("square", "green", .54), s("plus", "red", .30))],
      answer: 0,
      difficulty: 3
    },
    {
      title: "Какое число продолжает ряд: 1, 4, 10, 22, 46, ?",
      options: ["78", "90", "94", "98"],
      answer: 2,
      difficulty: 3
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [s("star", "red", .58, 0), s("star", "red", .58, 45), s("star", "red", .58, 90), s("hex", "blue", .58, 45), s("hex", "blue", .58, 90), s("hex", "blue", .58, 135), s("plus", "green", .58, 90), s("plus", "green", .58, 135), q],
      options: [s("plus", "green", .58, 180), s("plus", "green", .58, 225), s("plus", "green", .58, 135), s("x", "green", .58, 180)],
      answer: 0,
      difficulty: 4
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [combo(s("circle", "red", .52), s("star", "blue", .24)), combo(s("circle", "red", .52, 0, "outline"), s("diamond", "green", .24)), combo(s("circle", "red", .52, 0, "thin"), s("plus", "red", .24)), combo(s("square", "blue", .52), s("star", "green", .24)), combo(s("square", "blue", .52, 0, "outline"), s("diamond", "red", .24)), combo(s("square", "blue", .52, 0, "thin"), s("plus", "blue", .24)), combo(s("triangle", "green", .52), s("star", "red", .24)), combo(s("triangle", "green", .52, 0, "outline"), s("diamond", "blue", .24)), q],
      options: [combo(s("triangle", "green", .52, 0, "thin"), s("plus", "green", .24)), combo(s("triangle", "green", .52, 0, "thin"), s("plus", "blue", .24)), combo(s("square", "green", .52, 0, "thin"), s("plus", "green", .24)), combo(s("triangle", "blue", .52, 0, "thin"), s("plus", "green", .24))],
      answer: 0,
      difficulty: 4
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [pair(s("circle", "red", .42), s("star", "blue", .30)), pair(s("circle", "red", .50), s("diamond", "green", .34)), pair(s("circle", "red", .58), s("plus", "red", .38)), pair(s("square", "blue", .42), s("star", "green", .30)), pair(s("square", "blue", .50), s("diamond", "red", .34)), pair(s("square", "blue", .58), s("plus", "blue", .38)), pair(s("triangle", "green", .42), s("star", "red", .30)), pair(s("triangle", "green", .50), s("diamond", "blue", .34)), q],
      options: [pair(s("triangle", "green", .58), s("plus", "green", .38)), pair(s("triangle", "green", .58), s("plus", "blue", .38)), pair(s("triangle", "blue", .58), s("plus", "green", .38)), pair(s("square", "green", .58), s("plus", "green", .38))],
      answer: 0,
      difficulty: 4
    },
    {
      title: "Какое число продолжает ряд: 5, 11, 23, 47, 95, ?",
      options: ["143", "175", "191", "223"],
      answer: 2,
      difficulty: 4
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [combo(s("circle", "cyan", .60), s("star", "red", .24)), combo(s("circle", "cyan", .60, 0, "outline"), s("diamond", "green", .24)), combo(s("circle", "cyan", .60, 0, "thin"), s("plus", "blue", .24)), combo(s("square", "cyan", .54, 45), s("star", "green", .24)), combo(s("square", "cyan", .54, 45, "outline"), s("diamond", "red", .24)), combo(s("square", "cyan", .54, 45, "thin"), s("plus", "green", .24)), combo(s("triangle", "cyan", .48, 90), s("star", "blue", .24)), combo(s("triangle", "cyan", .48, 90, "outline"), s("diamond", "blue", .24)), q],
      options: [combo(s("triangle", "cyan", .48, 90, "thin"), s("plus", "green", .24)), combo(s("triangle", "cyan", .48, 90, "thin"), s("plus", "blue", .24)), combo(s("square", "cyan", .48, 90, "thin"), s("plus", "green", .24)), combo(s("triangle", "cyan", .48, 90), s("plus", "green", .24))],
      answer: 0,
      difficulty: 5
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [combo(s("star", "red", .52, 0), s("circle", "blue", .24)), combo(s("star", "red", .52, 45, "outline"), s("square", "green", .24)), combo(s("star", "red", .52, 90, "thin"), s("triangle", "red", .24)), combo(s("hex", "blue", .52, 45), s("circle", "green", .24)), combo(s("hex", "blue", .52, 90, "outline"), s("square", "red", .24)), combo(s("hex", "blue", .52, 135, "thin"), s("triangle", "blue", .24)), combo(s("plus", "green", .52, 90), s("circle", "red", .24)), combo(s("plus", "green", .52, 135, "outline"), s("square", "blue", .24)), q],
      options: [combo(s("plus", "green", .52, 180, "thin"), s("triangle", "green", .24)), combo(s("plus", "green", .52, 180, "thin"), s("triangle", "blue", .24)), combo(s("plus", "blue", .52, 180, "thin"), s("triangle", "green", .24)), combo(s("star", "green", .52, 180, "thin"), s("triangle", "green", .24))],
      answer: 0,
      difficulty: 5
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [pair(s("circle", "red", .42), s("square", "blue", .42)), pair(s("circle", "red", .50), s("square", "blue", .50)), pair(s("circle", "red", .58), s("square", "blue", .58)), pair(s("square", "blue", .42), s("triangle", "green", .42)), pair(s("square", "blue", .50), s("triangle", "green", .50)), pair(s("square", "blue", .58), s("triangle", "green", .58)), pair(s("triangle", "green", .42), s("diamond", "red", .42)), pair(s("triangle", "green", .50), s("diamond", "red", .50)), q],
      options: [pair(s("triangle", "green", .58), s("diamond", "red", .58)), pair(s("triangle", "green", .58), s("plus", "red", .58)), pair(s("square", "green", .58), s("diamond", "red", .58)), pair(s("triangle", "blue", .58), s("diamond", "red", .58))],
      answer: 0,
      difficulty: 4
    },
    {
      title: "Какой элемент завершает матрицу?",
      matrix: [combo(s("circle", "red", .54), s("star", "blue", .24)), combo(s("square", "blue", .54, 45), s("diamond", "green", .24)), combo(s("triangle", "green", .54, 90), s("plus", "red", .24)), combo(s("square", "blue", .48), s("star", "green", .24)), combo(s("triangle", "green", .48, 45), s("diamond", "red", .24)), combo(s("circle", "red", .48, 90), s("plus", "blue", .24)), combo(s("triangle", "green", .42), s("star", "red", .24)), combo(s("circle", "red", .42, 45), s("diamond", "blue", .24)), q],
      options: [combo(s("square", "blue", .42, 90), s("plus", "green", .24)), combo(s("triangle", "green", .42, 90), s("plus", "green", .24)), combo(s("square", "green", .42, 90), s("plus", "green", .24)), combo(s("circle", "blue", .42, 90), s("plus", "green", .24))],
      answer: 0,
      difficulty: 5
    }
  ];

  const baseShapes = ["circle", "square", "triangle"];
  const complexShapes = ["triangle", "hex", "star"];
  const symbols = ["star", "diamond", "plus"];
  const mainColors = ["red", "blue", "green"];
  const accentColors = ["blue", "green", "purple"];
  const deepAccents = ["cyan", "amber", "purple"];
  const styles = ["solid", "outline", "thin"];
  const rotations = [0, 45, 90];

  // Original items modeled after canonical matrix, sequence, weight and syllogism formats.
  const expertQuestions = [
    mkMatrix(
      "Какой элемент завершает матрицу?",
      (r, c) => s(pick(baseShapes, r), "blue", [.68, .52, .36][c]),
      [s("triangle", "blue", .68), s("triangle", "blue", .52), s("triangle", "blue", .36), s("square", "blue", .36)],
      2,
      1
    ),
    mkMatrix(
      "Какой цвет должен быть в пустой ячейке?",
      (r, c) => s("circle", pick(mainColors, r + c), .56, 0, pick(styles, c)),
      [s("circle", "red", .56, 0, "thin"), s("circle", "blue", .56, 0, "thin"), s("circle", "green", .56, 0, "thin"), s("circle", "amber", .56, 0, "thin")],
      1,
      1
    ),
    { title: "Какое число продолжает ряд: 2, 6, 18, 54, ?", options: ["108", "216", "144", "162"], answer: 3, difficulty: 1 },
    mkMatrix(
      "Какой поворот продолжает третий ряд?",
      (r, c) => s(pick(complexShapes, r), "purple", .58, (r + c) * 45),
      [s("star", "purple", .58, 180), s("star", "purple", .58, 135), s("hex", "purple", .58, 180), s("star", "purple", .58, 90)],
      0,
      1
    ),
    { title: "Аналогия: ХИРУРГ относится к СКАЛЬПЕЛЮ так же, как ХУДОЖНИК относится к ...", options: ["холсту", "кисти", "краске", "галерее"], answer: 1, difficulty: 1 },
    { title: "Какое слово не принадлежит ряду: мимолетный, скоротечный, краткий, долговечный?", options: ["мимолетный", "скоротечный", "долговечный", "краткий"], answer: 2, difficulty: 1 },
    { title: "Какое число продолжает ряд: 1, 4, 9, 16, ?", options: ["24", "32", "36", "25"], answer: 3, difficulty: 1 },
    mkMatrix(
      "Какой набор завершает сетку?",
      (r, c) => row(pick(baseShapes, r), pick(mainColors, r), c + 1),
      [row("triangle", "green", 2), row("circle", "green", 3), row("triangle", "blue", 3), row("triangle", "green", 3)],
      3,
      1
    ),

    mkMatrix(
      "Какой элемент сохраняет правила формы, заливки и внутреннего символа?",
      (r, c) => combo(
        s(pick(baseShapes, r), pick(mainColors, r), [.66, .58, .50][r], c * 20, pick(styles, c)),
        s(pick(symbols, c), pick(accentColors, c), [.24, .26, .28][c], c * 15)
      ),
      [
        combo(s("triangle", "green", .50, 40, "outline"), s("plus", "purple", .28, 30)),
        combo(s("triangle", "green", .50, 40, "thin"), s("plus", "purple", .28, 30)),
        combo(s("square", "green", .50, 40, "thin"), s("plus", "purple", .28, 30)),
        combo(s("triangle", "blue", .50, 40, "thin"), s("plus", "purple", .28, 30))
      ],
      1,
      2
    ),
    { title: "Какое число продолжает ряд: 1, 4, 10, 19, 31, 46, ?", options: ["64", "61", "67", "70"], answer: 0, difficulty: 2 },
    { title: "Какой элемент продолжает ряд: B2, E3, I5, N8, T13, ?", options: ["B21", "A20", "A21", "H21"], answer: 2, difficulty: 2 },
    mkMatrix(
      "Какой элемент завершает одновременный ряд формы, поворота и контура?",
      (r, c) => s(pick(baseShapes, r), pick(mainColors, r), [.66, .56, .46][r], pick(rotations, c), pick(styles, c)),
      [s("triangle", "green", .46, 90, "outline"), s("triangle", "green", .56, 90, "thin"), s("triangle", "green", .46, 90, "thin"), s("square", "green", .46, 90, "thin")],
      2,
      2
    ),
    { title: "Аналогия: КОМПАС относится к СЕВЕРУ так же, как ТЕРМОМЕТР относится к ...", options: ["теплу", "температуре", "ртути", "давлению"], answer: 1, difficulty: 2 },
    mkMatrix(
      "Какая пара завершает матрицу?",
      (r, c) => pair(
        s(pick(baseShapes, r), pick(mainColors, r), [.48, .54, .60][r]),
        s(pick(symbols, c), pick(accentColors, c), [.24, .28, .32][c], c * 30)
      ),
      [
        pair(s("triangle", "green", .60), s("plus", "purple", .32, 60)),
        pair(s("triangle", "green", .60), s("plus", "green", .32, 60)),
        pair(s("square", "green", .60), s("plus", "purple", .32, 60)),
        pair(s("triangle", "green", .60), s("diamond", "purple", .32, 60))
      ],
      0,
      2
    ),
    { title: "Какой элемент продолжает ряд: A1, C4, F9, J16, O25, ?", options: ["T36", "U35", "U36", "V36"], answer: 2, difficulty: 2 },
    mkMatrix(
      "Какой элемент завершает диагональную перестановку формы?",
      (r, c) => s(pick(baseShapes, r + c), pick(mainColors, c), [.68, .56, .44][r], (r + c) * 45),
      [s("square", "green", .44, 135), s("triangle", "green", .44, 180), s("square", "blue", .44, 180), s("square", "green", .44, 180)],
      3,
      3
    ),

    mkMatrix(
      "Какой элемент завершает матрицу с тремя одновременными правилами?",
      (r, c) => combo(
        s(pick(["circle", "hex", "triangle"], r), pick(mainColors, c), [.66, .58, .50][r], pick([0, 30, 60], r + c), pick(styles, c)),
        s(pick(symbols, r + c), pick(deepAccents, r), [.24, .28, .32][c], pick(rotations, r - c))
      ),
      [
        combo(s("triangle", "green", .50, 30, "thin"), s("plus", "purple", .32, 0)),
        combo(s("triangle", "blue", .50, 30, "thin"), s("diamond", "purple", .32, 0)),
        combo(s("triangle", "green", .50, 30, "thin"), s("diamond", "purple", .32, 0)),
        combo(s("triangle", "green", .50, 30, "outline"), s("diamond", "purple", .32, 0))
      ],
      2,
      4
    ),
    { title: "Какое число продолжает ряд: 2, 3, 8, 19, 46, 111, ?", options: ["248", "258", "288", "268"], answer: 3, difficulty: 4 },
    mkMatrix(
      "Какая пара сохраняет независимые правила слева и справа?",
      (r, c) => pair(
        s(pick(baseShapes, r), pick(mainColors, c), [.44, .52, .60][r], pick(rotations, r + c), pick(styles, r + c)),
        s(pick(symbols, c), pick(["purple", "green", "red"], r), [.30, .34, .38][c], pick([0, 30, 60], r * 2 + c))
      ),
      [
        pair(s("triangle", "green", .60, 45, "thin"), s("plus", "red", .38, 0)),
        pair(s("triangle", "green", .60, 45, "outline"), s("plus", "red", .38, 0)),
        pair(s("triangle", "green", .60, 45, "outline"), s("plus", "green", .38, 0)),
        pair(s("square", "green", .60, 45, "outline"), s("plus", "red", .38, 0))
      ],
      1,
      4
    ),
    mkMatrix(
      "Какой символ завершает ряд поворотов и толщины?",
      (r, c) => s(pick(["plus", "x", "star"], r), "purple", [.62, .54, .46][r], c * 45 + r * 30, pick(styles, c)),
      [s("star", "purple", .46, 150, "thin"), s("star", "purple", .46, 120, "thin"), s("plus", "purple", .46, 150, "thin"), s("star", "purple", .54, 150, "thin")],
      0,
      3
    ),
    { title: "Логический вывод: все лиры являются санами. Ни один сан не является веком. Что обязательно верно?", options: ["Ни одна лира не является веком", "Некоторые века являются лирами", "Некоторые саны являются веками", "Все века являются санами"], answer: 0, difficulty: 4 },
    { title: "Какое число продолжает чередующийся ряд: 2, 4, 3, 9, 5, 25, 7, ?", options: ["36", "49", "64", "81"], answer: 1, difficulty: 3 },
    mkMatrix(
      "Какой элемент продолжает перекрестное правило внутреннего цвета?",
      (r, c) => combo(
        s(pick(baseShapes, r + c), pick(mainColors, r), [.64, .56, .48][c], (r + c) * 30, pick(styles, r)),
        s(pick(symbols, c), pick(deepAccents, r + c), .27 + c * .03, c * 45)
      ),
      [
        combo(s("square", "green", .48, 120, "thin"), s("plus", "purple", .33, 90)),
        combo(s("square", "green", .48, 90, "thin"), s("plus", "amber", .33, 90)),
        combo(s("triangle", "green", .48, 120, "thin"), s("plus", "amber", .33, 90)),
        combo(s("square", "green", .48, 120, "thin"), s("plus", "amber", .33, 90))
      ],
      3,
      4
    ),
    { title: "Фигурные веса: 2 круга + квадрат = 19, круг + 2 квадрата = 23, 2 квадрата + треугольник = 25. Сколько весит круг + квадрат + треугольник?", options: ["19", "20", "21", "22"], answer: 2, difficulty: 4 },

    mkMatrix(
      "Какой элемент завершает финальную матрицу?",
      (r, c) => combo(
        s(pick(["circle", "square", "hex"], r + c), pick(mainColors, r + 2 * c), pick([.68, .58, .48], r + c), pick([0, 30, 60, 90], r + c), pick(styles, c - r)),
        s(pick(symbols, 2 * r + c), pick(deepAccents, r - c), [.22, .26, .30][c], pick(rotations, r + 2 * c))
      ),
      [
        combo(s("square", "red", .58, 0, "solid"), s("star", "cyan", .30, 0)),
        combo(s("hex", "red", .58, 0, "solid"), s("star", "cyan", .30, 0)),
        combo(s("square", "green", .58, 0, "solid"), s("star", "cyan", .30, 0)),
        combo(s("square", "red", .48, 0, "solid"), s("star", "cyan", .30, 0))
      ],
      0,
      5
    ),
    { title: "Какое число продолжает рекурсивный ряд: 1, 2, 5, 12, 29, 70, ?", options: ["151", "160", "169", "181"], answer: 2, difficulty: 5 },
    mkMatrix(
      "Какая пара завершает систему двух преобразований?",
      (r, c) => pair(
        s(pick(["triangle", "circle", "square"], r), pick(["green", "red", "blue"], r + c), [.48, .54, .60][c], r * 45 + c * 30, pick(styles, r)),
        s(pick(["diamond", "plus", "star"], c), pick(["purple", "cyan", "amber"], 2 * r + c), [.38, .34, .30][r], c * 45 - r * 15, pick(styles, c))
      ),
      [
        pair(s("square", "red", .60, 150, "thin"), s("plus", "purple", .30, 60, "thin")),
        pair(s("square", "red", .60, 150, "thin"), s("star", "purple", .30, 60, "thin")),
        pair(s("square", "blue", .60, 150, "thin"), s("star", "purple", .30, 60, "thin")),
        pair(s("circle", "red", .60, 150, "thin"), s("star", "purple", .30, 60, "thin"))
      ],
      1,
      5
    ),
    { title: "Если некоторые нары являются лимами, все лимы являются правами, и ни один прав не является соном, какое утверждение обязательно верно?", options: ["Некоторые нары не являются сонами", "Все нары являются правами", "Некоторые соны являются лимами", "Ни один нар не является соном"], answer: 0, difficulty: 5 },
    mkMatrix(
      "Что завершает правило пересечения формы и позиции?",
      (r, c) => combo(
        s(pick(["circle", "triangle", "diamond"], r), pick(["orange", "cyan", "green"], c), [.62, .54, .46][r], pick(rotations, r * c), pick(styles, r + c)),
        s(pick(["plus", "star", "hex"], r + c), pick(["red", "blue", "purple"], r), pick([.23, .27, .31], r + 2 * c), pick([0, 30, 60], c))
      ),
      [
        combo(s("diamond", "green", .46, 45, "thin"), s("hex", "purple", .23, 60)),
        combo(s("diamond", "cyan", .46, 45, "outline"), s("hex", "purple", .23, 60)),
        combo(s("triangle", "green", .46, 45, "outline"), s("hex", "purple", .23, 60)),
        combo(s("diamond", "green", .46, 45, "outline"), s("star", "purple", .23, 60))
      ],
      3,
      5
    ),
    { title: "Какой элемент продолжает ряд: A1, D2, H4, M7, S11, Z16, ?", options: ["H22", "G22", "H23", "F21"], answer: 0, difficulty: 5 },
    mkMatrix(
      "Какой элемент завершает самую сложную матрицу?",
      (r, c) => combo(
        s(pick(["star", "hex", "plus"], c), pick(mainColors, r + c), [.68, .58, .48][r], r * 60 + c * 30, pick(styles, c - r)),
        s(pick(baseShapes, 2 * c + r), pick(deepAccents, r), [.20, .25, .30][r], (c - r) * 45)
      ),
      [
        combo(s("plus", "blue", .48, 180, "thin"), s("circle", "purple", .30, 0)),
        combo(s("plus", "blue", .48, 180, "solid"), s("circle", "purple", .30, 0)),
        combo(s("hex", "blue", .48, 180, "solid"), s("circle", "purple", .30, 0)),
        combo(s("plus", "green", .48, 180, "solid"), s("circle", "purple", .30, 0))
      ],
      1,
      5
    ),
    mkMatrix(
      "Финальный вопрос: какой элемент одновременно завершает строки, столбцы и диагонали?",
      (r, c) => pair(
        combo(
          s(pick(baseShapes, r + c), pick(mainColors, r), [.58, .52, .46][c], (r + c) * 45, pick(styles, r)),
          s(pick(symbols, c - r), pick(deepAccents, c), .22 + r * .03, r * 30 + c * 15)
        ),
        s(pick(["hex", "plus", "diamond"], r * 2 + c), pick(["purple", "green", "red"], r + c), [.30, .34, .38][c], r * 20 + c * 40, pick(styles, c))
      ),
      [
        pair(combo(s("square", "green", .46, 180, "thin"), s("diamond", "purple", .28, 90)), s("hex", "green", .38, 120, "thin")),
        pair(combo(s("square", "green", .46, 180, "thin"), s("star", "amber", .28, 90)), s("hex", "green", .38, 120, "thin")),
        pair(combo(s("triangle", "green", .46, 180, "thin"), s("star", "purple", .28, 90)), s("hex", "green", .38, 120, "thin")),
        pair(combo(s("square", "green", .46, 180, "thin"), s("star", "purple", .28, 90)), s("hex", "green", .38, 120, "thin"))
      ],
      3,
      5
    )
  ];

  questions.splice(0, questions.length, ...expertQuestions);
  questions.forEach((item, index) => {
    item.stage = index < 8 ? 1 : index < 16 ? 2 : index < 24 ? 3 : 4;
  });

  const card = document.getElementById("questionCard");
  const answeredCount = document.getElementById("answeredCount");
  const totalCount = document.getElementById("totalCount");
  const progressFill = document.getElementById("progressFill");
  const timerValue = document.getElementById("timerValue");
  totalCount.textContent = questions.length;

  const ageBands = [
    { min: 6, max: 9, offset: 4 },
    { min: 10, max: 13, offset: 3 },
    { min: 14, max: 17, offset: 1 },
    { min: 18, max: 29, offset: 0 },
    { min: 30, max: 44, offset: -1 },
    { min: 45, max: 59, offset: -2 },
    { min: 60, max: 120, offset: -3 }
  ];

  function bandForAge(age) {
    return ageBands.find(b => age >= b.min && age <= b.max) || ageBands[3];
  }

  function fmt(seconds) {
    const m = Math.floor(Math.max(0, seconds) / 60);
    const s = Math.max(0, seconds) % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function durationForAge(age) {
    const weighted = questions.reduce((sum, item) => sum + (item.difficulty || 2), 0);
    const ageFactor = age < 14 ? 1.08 : age < 30 ? 1 : age < 45 ? 1.03 : age < 60 ? 1.07 : 1.1;
    return Math.max(12 * 60, Math.min(22 * 60, Math.round(weighted * 12 * ageFactor)));
  }

  function liveTimeLeft() {
    if (!app.startedAt) return app.duration;
    return Math.max(0, app.duration - Math.floor((Date.now() - app.startedAt) / 1000));
  }

  function answeredTotal() {
    return app.answers.filter(v => v !== null).length;
  }

  function rawScore() {
    const maxPoints = questions.reduce((sum, item) => sum + (item.difficulty || 2), 0);
    const points = questions.reduce((sum, item, index) => {
      return sum + (app.answers[index] === item.answer ? (item.difficulty || 2) : 0);
    }, 0);
    return { points, maxPoints };
  }

  function iqScore() {
    const band = bandForAge(app.age);
    const raw = rawScore();
    const accuracy = raw.maxPoints ? raw.points / raw.maxPoints : 0;
    const speed = app.duration ? liveTimeLeft() / app.duration : 0;
    const coverage = answeredTotal() / questions.length;
    const speedBonus = accuracy >= 0.58 ? speed * 8 : speed * 1.5;
    const completionPenalty = Math.max(0, 0.85 - coverage) * 22;
    const value = Math.round(
      60 +
      accuracy * 86 +
      coverage * 5 +
      speedBonus -
      completionPenalty +
      band.offset
    );
    return Math.max(60, Math.min(160, value));
  }

  function updateTop() {
    answeredCount.textContent = answeredTotal();
    progressFill.style.width = app.mode === "quiz" || app.mode === "result" ? `${((app.current + 1) / questions.length) * 100}%` : "0%";
    timerValue.textContent = app.mode === "quiz" ? fmt(liveTimeLeft()) : "--:--";
  }

  function start() {
    const input = document.getElementById("ageInput");
    const age = Math.min(120, Math.max(6, Number(input?.value || app.age)));
    app.age = age;
    app.mode = "quiz";
    app.current = 0;
    app.answers = Array(questions.length).fill(null);
    app.skipped = new Set();
    app.startedAt = Date.now();
    app.duration = durationForAge(age);
    clearInterval(app.timer);
    app.timer = setInterval(() => {
      if (app.mode !== "quiz") return;
      if (liveTimeLeft() <= 0) {
        finish();
        return;
      }
      updateTop();
    }, 1000);
    renderQuiz();
  }

  function jump(index) {
    app.current = index;
    renderQuiz();
  }

  function answer(index) {
    app.answers[app.current] = index;
    app.skipped.delete(app.current);
    renderQuiz();
  }

  function prev() {
    app.current = Math.max(0, app.current - 1);
    renderQuiz();
  }

  function next(skip = false) {
    if (skip && app.answers[app.current] === null) {
      app.skipped.add(app.current);
    } else if (app.answers[app.current] === null) {
      app.skipped.add(app.current);
    }
    if (app.current >= questions.length - 1) {
      finish();
      return;
    }
    app.current += 1;
    renderQuiz();
  }

  function finish() {
    app.mode = "result";
    clearInterval(app.timer);
    renderResult();
  }

  function chips() {
    return `
      <div class="nav-strip" aria-label="Список вопросов">
        ${questions.map((_, index) => {
          const answered = app.answers[index] !== null;
          const cls = ["chip", answered ? "answered" : app.skipped.has(index) ? "skipped" : "pending", index === app.current ? "current" : ""].filter(Boolean).join(" ");
          return `<button type="button" class="${cls}" data-jump="${index}">${index + 1}</button>`;
        }).join("")}
      </div>
    `;
  }

  function renderStart() {
    updateTop();
    card.innerHTML = `
      <div class="start-panel">
        <div class="start-copy">
          <h2>Spirit IQ Test</h2>
          <p>Возраст влияет на норму результата, время и итоговую оценку. Можно пропускать вопросы и возвращаться к ним до завершения.</p>
        </div>
        <div class="start-form">
          <div class="field">
            <label for="ageInput">Возраст</label>
            <input id="ageInput" type="number" min="6" max="99" step="1" value="${app.age}">
          </div>
          <button class="primary" id="startBtn" type="button">Начать</button>
        </div>
      </div>
    `;
    document.getElementById("startBtn").addEventListener("click", start);
    document.getElementById("ageInput").addEventListener("keydown", e => {
      if (e.key === "Enter") start();
    });
  }

  function renderQuiz() {
    app.skipped.delete(app.current);
    updateTop();
    const item = questions[app.current];
    const chosen = app.answers[app.current];
    const visualMode = typeof item.options[0] !== "string";
    const matrix = item.matrix
      ? `<div class="visual-wrap"><div class="matrix">${item.matrix.map(v => v?.kind === "missing" ? visual(v) : `<div class="tile">${visual(v)}</div>`).join("")}</div></div>`
      : "";
    const prompt = item.prompt ? `<div class="visual-wrap"><div class="prompt-visual">${visual(item.prompt)}</div></div>` : "";
    card.innerHTML = `
      <div class="question">
        <div class="quiz-meta">
          <span class="pill">Вопрос ${app.current + 1} / ${questions.length}</span>
          <span class="pill">Этап ${item.stage || 2} / 4</span>
          <span class="pill">${chosen === null ? "пропущен" : `выбран ${String.fromCharCode(65 + chosen)}`}</span>
        </div>
        <h2 class="question-title"><span class="question-index">${app.current + 1}.</span><span>${item.title}</span></h2>
        <div class="stage">
          ${matrix}
          ${prompt}
          <div class="options ${visualMode ? "" : "text-options"}">
            ${item.options.map((opt, index) => {
              const isChosen = chosen === index;
              return `<button class="option ${isChosen ? "selected" : ""}" data-choice="${index}" type="button">${
                visualMode
                  ? `<span class="option-key">${String.fromCharCode(65 + index)}</span><div class="option-visual">${visual(opt)}</div>`
                  : `<span class="option-key">${String.fromCharCode(65 + index)}</span><span class="option-text">${opt}</span>`
              }</button>`;
            }).join("")}
          </div>
          ${chips()}
          <div class="question-tools">
            <button type="button" id="prevBtn" ${app.current === 0 ? "disabled" : ""}>Назад</button>
            <button type="button" id="skipBtn">${app.current === questions.length - 1 ? "Финиш" : "Пропустить"}</button>
            <button class="primary" type="button" id="nextBtn">${app.current === questions.length - 1 ? "Завершить" : "Далее"}</button>
          </div>
        </div>
      </div>
    `;

    card.querySelectorAll("[data-choice]").forEach(btn => {
      btn.addEventListener("click", () => answer(Number(btn.dataset.choice)));
    });
    card.querySelectorAll("[data-jump]").forEach(btn => {
      btn.addEventListener("click", () => jump(Number(btn.dataset.jump)));
    });
    document.getElementById("prevBtn").addEventListener("click", prev);
    document.getElementById("skipBtn").addEventListener("click", () => next(true));
    document.getElementById("nextBtn").addEventListener("click", () => next(false));
  }

  function renderResult() {
    updateTop();
    const raw = rawScore();
    const iq = iqScore();
    const review = questions.map((item, index) => {
      const given = app.answers[index];
      const correct = item.answer;
      const status = given === null ? "пропуск" : given === correct ? "верно" : `ошибка, верно ${String.fromCharCode(65 + correct)}`;
      const cls = given === null || given !== correct ? "bad" : "ok";
      return `<span class="${cls}">${index + 1}. ${status}</span>`;
    }).join("");
    card.innerHTML = `
      <div class="result">
        <h2>${iq}</h2>
        <p>Возраст: ${app.age}. Сырые баллы: ${raw.points.toFixed(1)} / ${raw.maxPoints.toFixed(1)}. Время: ${fmt(app.duration - liveTimeLeft())} из ${fmt(app.duration)}.</p>
        <p>Правильность и ошибки раскрыты только в конце. Сложные вопросы дают больший вес в оценке.</p>
        <div class="review">${review}</div>
        <button class="restart" id="restartBtn" type="button">Пройти заново</button>
      </div>
    `;
    document.getElementById("restartBtn").addEventListener("click", () => {
      clearInterval(app.timer);
      app.mode = "start";
      app.current = 0;
      app.answers = Array(questions.length).fill(null);
      app.skipped = new Set();
      app.startedAt = 0;
      app.duration = 0;
      renderStart();
    });
  }

  function spiritSelect() {
    if (app.mode !== "quiz") return;
    answer(questions[app.current].answer);
    showToast("Spirit выбрал правильный ответ");
  }

  document.addEventListener("keydown", event => {
    if (event.target && event.target.id === "ageInput" && event.key !== "Enter") return;
    if (app.mode === "start") {
      if (event.key === "Enter") {
        event.preventDefault();
        start();
      }
      return;
    }

    event.stopImmediatePropagation();

    if (app.mode !== "quiz") return;

    if (event.key === "Enter") {
      event.preventDefault();
      next(false);
      return;
    }

    const key = event.key.toLowerCase();
    if (/^[a-zа-я]$/.test(key)) {
      app.timerBuffer = (app.timerBuffer || "") + key;
      app.timerBuffer = app.timerBuffer.slice(-12);
      if (app.timerBuffer.endsWith("spirit")) {
        app.timerBuffer = "";
        spiritSelect();
        return;
      }
    }

    if (["a", "b", "c", "d", "ф", "и", "с", "в"].includes(key)) {
      const map = { a: 0, b: 1, c: 2, d: 3, "ф": 0, "и": 1, "с": 2, "в": 3 };
      answer(map[key]);
      return;
    }

    if (event.key === "ArrowRight") {
      next(false);
      return;
    }
    if (event.key === "ArrowLeft") {
      prev();
    }
  }, true);

  updateTop();
  renderStart();
})();
