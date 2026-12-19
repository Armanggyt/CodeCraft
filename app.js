const $ = (s) => document.querySelector(s),
  modal = $("#modal"),
  key = "craft-v1";
let state = JSON.parse(localStorage.getItem(key) || "null") || fresh(),
  page = 0,
  unitId = 0,
  game = null,
  screen = "",
  hint = 0;
function save() {
  if (!account) localStorage.setItem(key, JSON.stringify(state));
}
function sync() {
  tick(state);
  save();
}
const tr = (s) => s.split("|")[state.lang] ?? s.split("|")[0];
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const icon = (n, size = 22) => `<i data-lucide="${n}" width="${size}" height="${size}"></i>`;
const btn = (action, body, cls = "", disabled = false) =>
  `<button class="${cls}" data-act="${action}" ${disabled ? "disabled" : ""}>${body}</button>`;
const bar = (x, max) => `<div class="bar"><div style="width:${Math.min(100, (x / max) * 100)}%"></div></div>`;
const nav = [
  "Ուղի|Path|Путь",
  "Առաջադրանքներ|Quests|Задания",
  "Լիգաներ|Leagues|Лиги",
  "AI Tutor",
  "Պրոֆիլ|Profile|Профиль",
];
const settings = "Կարգավորումներ|Settings|Настройки",
  daily = "Օրվա նպատակներ|Daily goals|Цели дня",
  start = "Սկսել|Start|Начать",
  next = "Շարունակել|Continue|Далее",
  correct = "Ճիշտ է|Correct|Верно",
  done = "Ավարտված է|Completed|Завершено",
  chapter = "Բաժին|Unit|Раздел";
const kinds = {
  lesson: "Դաս|Lesson|Урок",
  bug: "Սխալ|Bug|Ошибка",
  project: "Նախագիծ|Project|Проект",
  chest: "Սնդուկ|Chest|Сундук",
};
const icons = { lesson: "book-open", bug: "bug", project: "code-xml", chest: "gift" };
const all = () => courses[state.course].flatMap((u) => u.levels),
  pos = () => state.progress[state.course] || 0;
function currentUnit() {
  let n = pos();
  unitId = 0;
  while (unitId < courses[state.course].length - 1 && n >= courses[state.course][unitId].levels.length)
    n -= courses[state.course][unitId++].levels.length;
}
const logos = {
  Python: "python",
  SQL: "azuresqldatabase",
  "HTML & CSS": "html5 css3",
  TypeScript: "typescript",
  Rust: "rust",
  C: "c",
  "C++": "cplusplus",
  "C#": "csharp",
  Swift: "swift",
  Kotlin: "kotlin",
  Java: "java",
  Dart: "dart",
};
function brand(id) {
  return '<img class="brand ' + id + '" width="28" height="28" alt="" src="logos/' + id + '.svg">';
}
function courseIcon(course) {
  return '<span class="courseLogo">' + logos[course].split(" ").map(brand).join("") + "</span>";
}
function stats() {
  return [
    ["fire", state.streak, "streak"],
    ["bolt", state.xp + " XP", "xp"],
    ["gem", state.gems, "shop"],
    ["heart", state.super ? "∞" : state.hearts, "energy"],
  ]
    .map(([a, b, c]) => btn(c, art(a, a === "bolt" ? 19 : 24) + b, "stat " + a))
    .join("");
}
function render() {
  sync();
  document.documentElement.lang = ["hy", "en", "ru"][state.lang];
  $("#app").innerHTML =
    `<aside><div class="logo"><span>&lt;/&gt;</span>CodeCraft</div><nav>${nav.map((t, i) => btn("page:" + i, icon(["map", "target", "trophy", "bot", "user-round"][i], 23) + "<span>" + tr(t) + "</span>", (i === page ? "selected " : "") + "nav" + i)).join("")}</nav>
 <footer>${btn("settings", icon("settings") + tr(settings))}${btn("page:4", art("avatar", 39) + "<span>" + identity() + "<small>" + (tr("Իմ հաշիվը|My account|Мой аккаунт")) + "</small></span>" + icon("chevrons-up-down", 17), "account")}</footer></aside>
 <main><header>${btn("courses", courseIcon(state.course) + "<b>" + state.course + "</b>" + icon("chevron-down", 16), "course")}<div class="stats">${stats()}</div>
 <div class="utilities">${btn("lang", '<span class="flag f' + state.lang + '"></span>' + ["ՀԱՅ", "EN", "RU"][state.lang] + icon("chevron-down", 14), "language")}${btn("sound", icon(state.sound ? "volume-2" : "volume-x", 20), "sound")}${btn("page:4", art("avatar", 35), "headUser")}</div></header>
 <div class="layout"><section>${[path, () => quests(true), () => league(true), tutorPage, profile][page]()}</section><div class="rail">${page === 1 ? "" : quests(false)}${page === 2 ? "" : league(false)}${promo()}</div></div></main>`;
  refresh();
}
function refresh() {
  lucide.createIcons();
  document.querySelectorAll("nav button").forEach((b, i) => {
    b.title = tr(nav[i]);
    b.setAttribute("aria-label", b.title);
  });
  document
    .querySelectorAll(".node")
    .forEach((b) => b.setAttribute("aria-label", b.nextElementSibling.textContent));
  document.querySelectorAll(".close").forEach((b) => b.setAttribute("aria-label", tr("Փակել|Close|Закрыть")));
  document.querySelectorAll(".sound").forEach((b) => b.setAttribute("aria-label", tr("Ձայն|Sound|Звук")));
}
function path() {
  let units = courses[state.course],
    unit = units[unitId],
    offset = units.slice(0, unitId).flatMap((u) => u.levels).length,
    total = unit.levels.length - 1,
    count = Math.max(0, Math.min(total, pos() - offset));
  let html = `<div class="banner">${landscape}<div class="unitHead">${btn("units", tr(chapter) + " " + (unitId + 1) + icon("chevron-down", 16))}<h1>${tr(unit.name)}</h1><div class="row">${bar(count, total)}<b>${count} / ${total}</b></div></div>${btn("units", icon("book-open", 23), "book")}</div>`;
  let coords = [46, 62, 49, 32, 47, 62],
    line = "",
    stars = "";
  for (let i = 0; i < 42; i++)
    stars += `<i class="star" style="left:${(i * 47 + 7) % 98}%;top:${(i * i * 7 + i * 31 + 3) % 99}%;opacity:${0.16 + (i % 5) * 0.1}">${i % 4 ? "·" : "+"}</i>`;
  let nodes = unit.levels
    .map((l, i) => {
      let id = i + offset,
        locked = id > pos(),
        active = id === pos(),
        x = coords[i],
        y = 106 + 135 * i;
      if (i) line += `M${coords[i - 1]} ${y - 135} C${coords[i - 1]} ${y - 53} ${x} ${y - 82} ${x} ${y}`;
      return `<div class="point ${x > 50 ? "left" : ""} ${active ? "active" : locked ? "locked" : "passed"} ${l.kind}" style="left:${x}%;top:${y}px">
 ${active ? '<div class="guide">' + art("bot", 85) + "</div>" : ""}
 ${btn("level:" + id, l.kind === "chest" ? art("chest", 76) : icon(active ? "play" : locked ? icons[l.kind] : "check", 32), "node", locked)}
 ${btn("level:" + id, "<small>" + (locked ? icon("lock-keyhole", 13) : "") + (active ? tr(start) : tr(kinds[l.kind])) + (l.kind === "chest" ? "" : " · " + String(i + 1).padStart(2, "0")) + "</small><strong>" + tr(l.title) + "</strong>", "caption", locked)}</div>`;
    })
    .join("");
  let height = unit.levels.length * 135 + 40;
  return (
    html +
    `<div class="map current-${pos() - offset}" style="height:${height}px">${stars}<div class="float one">${terrain(true, 9)}</div><div class="float two">${terrain(true, 71)}</div><svg class="route" viewBox="0 0 100 ${height}" preserveAspectRatio="none"><path d="${line}" vector-effect="non-scaling-stroke"/></svg>${nodes}</div>` +
    (units[unitId + 1]
      ? btn(
          "unit:" + (unitId + 1),
          tr(units[unitId + 1].name) + icon("arrow-down"),
          "wide secondary",
          pos() < offset + total + 1,
        )
      : "")
  );
}
function questData() {
  return [
    ["bolt", "xp", 50, "Հավաքիր 50 XP|Earn 50 XP|Набери 50 XP"],
    ["book", "levels", 3, "Ավարտիր 3 մակարդակ|Finish 3 levels|Пройди 3 уровня"],
    ["bug", "bugs", 1, "Ուղղիր 1 սխալ|Fix 1 bug|Исправь 1 ошибку"],
  ];
}
function quests(full) {
  return `<article class="quests ${full ? "large" : ""}"><h2>${tr(daily)}${full ? icon("target") : btn("page:1", icon("chevron-right", 20))}</h2>${full ? "<p>" + tr("Յուրաքանչյուր նպատակի համար ստացիր 10 բյուրեղ։|Claim 10 gems per goal.|За каждую цель получи 10 кристаллов.") + "</p>" : ""}${questData()
    .map(([pic, k, n, t], i) => {
      let v = Math.min(n, state.daily[k]),
        claimed = state.daily.claimed.includes(k);
      return btn(
        "quest:" + i,
        (i === 0 ? art("bolt", 23) : icon(i === 1 ? "book-open" : "bug", 26)) +
          `<div><div class="row">${tr(t)}<b>${claimed ? "✓" : v === n ? "+10 💎" : v + "/" + n}</b></div>${bar(v, n)}</div>`,
        "quest q" + i,
        claimed,
      );
    })
    .join("")}</article>`;
}
const divisions = [
  "Բրոնզե լիգա|Bronze league|Бронзовая лига",
  "Արծաթե լիգա|Silver league|Серебряная лига",
  "Ոսկե լիգա|Gold league|Золотая лига",
];
function league(full) {
  let div = Math.min(2, Math.floor(state.xp / 200)),
    users = ["Mia", "Leo", "Nora", "Kai", "Eva", "Sam", "Lily"].map((n, i) => [
      n,
      div * 200 + [186, 152, 128, 105, 67, 35, 12][i],
    ]);
  users.push([identity(), state.xp, true]);
  users.sort((a, b) => b[1] - a[1]);
  let rank = users.findIndex((u) => u[2]);
  return `<article class="league d${div} ${full ? "large" : ""}"><h2>${tr(divisions[div])}${full ? icon("trophy") : btn("page:2", icon("chevron-right", 20))}</h2>
 <div class="rank">${art("cup", 58)}<div><strong>${tr("Քո տեղը|Your rank|Твоё место")} · #${rank + 1}</strong><small>${div === 2 ? tr(divisions[2]) : (div + 1) * 200 - state.xp + " XP → " + tr(divisions[div + 1])}</small></div></div>
 ${full ? "<p>" + tr("Տեղական մրցաշար՝ սիմուլացված խաղացողներով|Local league with simulated players|Локальная лига с виртуальными игроками") + "</p>" + users.map(([name, xp], i) => `<div class="player ${i === rank ? "me" : ""}">#${i + 1}　${name}<b>${xp} XP</b></div>`).join("") : btn("page:2", tr("Դիտել աղյուսակը|View leaderboard|Смотреть рейтинг"), "wide secondary")}</article>`;
}
function promo() {
  return `<article class="promo">${art("crystal", 72)}<h2>Super CodeCraft</h2><p>${tr("Անսահման սրտեր և բյուրեղների փաթեթներ|Unlimited hearts and gem packs|Бесконечные сердца и кристаллы")}</p>${btn("shop", state.super ? "Super ✓" : tr("Փորձել անվճար|Try for free|Попробовать"), "purple wide")}</article>`;
}
function profile() {
  let projects = Object.entries(courses).flatMap(([c, units]) =>
    units
      .flatMap((u) => u.levels)
      .slice(0, state.progress[c] || 0)
      .filter((l) => l.kind === "project")
      .map((l) => c + " · " + tr(l.title)),
  );
  return `<article class="large">${art("avatar", 72)}<h1>${identity()}</h1>${accountButton()}<div class="stats">${stats()}</div><h3>${tr("Ավարտված նախագծեր|Completed projects|Готовые проекты")} · ${projects.length}</h3>${projects.map((p) => "<p>✓ " + p + "</p>").join("")}${Object.keys(
    courses,
  )
    .map((c) =>
      state.progress[c]
        ? "<h4>" + c + "</h4>" + bar(state.progress[c], courses[c].flatMap((u) => u.levels).length)
        : "",
    )
    .join("")}${btn("settings", icon("settings") + tr(settings), "wide secondary")}</article>`;
}
function tutorPage() {
  let l = all()[pos()];
  return `<article class="large">${art("bot", 80, "think")}<h1>AI Tutor</h1><p>${tr("Տեղային օգնականը հուշումներ է տալիս ընթացիկ խնդրի համար։|This offline tutor gives hints for your current task.|Локальный помощник подскажет решение текущей задачи.")}</p>${l ? "<h3>" + tr(l.title) + "</h3><p>" + (l.steps ? tr(l.steps[0].tip) : tr(l.title)) + "</p>" + btn("level:" + pos(), tr(next), "primary") : btn("courses", tr(done), "primary")}</article>`;
}
function show(title, body, cls = "") {
  modal.className = cls;
  modal.innerHTML = `<div class="modalHead"><h2>${title}</h2>${btn("close", icon("x"), "close")}</div>${body}`;
  if (!modal.open) modal.showModal();
  refresh();
}
function closeModal() {
  stopReading();
  modal.close();
  game = null;
  screen = "";
  render();
}
const reset = "Զրոյացնել առաջընթացը|Reset progress|Сбросить прогресс",
  gems = "Բյուրեղներ|Gems|Кристаллы",
  energy = "Սրտեր|Hearts|Сердца";
function timer() {
  let n = Math.max(0, Math.ceil((state.regen - Date.now()) / 1000));
  return Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
}
function menu(a) {
  screen = a;
  switch (a) {
    case "lang":
      show(
        "Հայերեն · English · Русский",
        ["Հայերեն", "English", "Русский"]
          .map((l, i) =>
            btn(
              "language:" + i,
              '<span class="flag f' + i + '"></span>' + l + (state.lang === i ? " ✓" : ""),
              "wide secondary",
            ),
          )
          .join(""),
      );
      break;
    case "courses":
      show(
        tr("Դասընթացներ|Courses|Курсы"),
        '<div class="grid">' +
          Object.keys(courses)
            .map((c) =>
              btn(
                "course:" + c,
                courseIcon(c) + "<span>" + c + "</span>" + (state.course === c ? icon("check", 17) : ""),
                "secondary courseItem " + (state.course === c ? "current" : ""),
              ),
            )
            .join("") +
          "</div>",
      );
      break;
    case "units":
      show(
        state.course,
        courses[state.course]
          .map((u, i) =>
            btn(
              "unit:" + i,
              i + 1 + ". " + tr(u.name),
              "wide secondary",
              courses[state.course].slice(0, i).flatMap((u) => u.levels).length > pos(),
            ),
          )
          .join(""),
      );
      break;
    case "settings":
      show(
        tr(settings),
        btn("lang", icon("languages") + ["Հայերեն", "English", "Русский"][state.lang], "wide secondary") +
          btn(
            "sound",
            icon(state.sound ? "volume-2" : "volume-x") + tr("Ձայն|Sound|Звук"),
            "wide secondary",
          ) +
          btn(
            "auto",
            icon(state.narration ? "toggle-right" : "toggle-left") + tr(voiceSetting),
            "wide secondary",
          ) +
          btn("reset", tr(reset), "wide danger"),
      );
      break;
    case "reset":
      show(
        tr(reset) + "?",
        btn(
          "confirm",
          tr("Այո, ջնջել բոլոր արդյունքները|Yes, erase all results|Да, удалить все результаты"),
          "wide danger",
        ) + btn("close", tr("Չեղարկել|Cancel|Отмена"), "wide secondary"),
      );
      break;
    case "shop":
      show(
        "Super CodeCraft · Demo",
        art("crystal", 60) +
          "<p>" +
          tr(
            "Փորձնական ռեժիմ՝ առանց իրական վճարումների։|Demo only. No real payments.|Демо без реальных платежей.",
          ) +
          "</p>" +
          btn("super", tr(energy) + " ∞ " + (state.super ? "ON ✓" : "OFF"), "wide purple") +
          "<h3>" +
          tr(gems) +
          " · " +
          state.gems +
          "</h3>" +
          [50, 100, 300]
            .map((n) => btn("pack:" + n, art("gem", 23) + " +" + n + " · Demo", "wide secondary"))
            .join(""),
      );
      break;
    case "energy":
      show(
        art("heart") + tr(energy) + " · " + (state.super ? "∞" : state.hearts + "/5"),
        "<p>" +
          tr(
            "Ամեն 15 րոպեն մեկ վերականգնվում է մեկ սիրտ։|Recover one heart every 15 minutes.|Каждые 15 минут возвращается одно сердце.",
          ) +
          "</p>" +
          (state.hearts < 5 ? '<h3 id="timer">' + timer() + "</h3>" : "") +
          btn(
            "refill",
            tr("Լիցքավորել|Refill|Пополнить") + " · 20 " + art("gem", 21),
            "wide primary",
            state.hearts === 5 || state.gems < 20,
          ) +
          btn("shop", "Super CodeCraft", "purple wide"),
      );
      break;
    case "streak":
      show(
        art("fire") + tr("Օրերի շարք|Day streak|Дней подряд") + " · " + state.streak,
        "<p>" +
          tr(
            "Ամեն օր ավարտիր նոր մակարդակ՝ շարքը պահպանելու համար։|Complete a new level every day to keep your streak.|Каждый день проходи новый уровень, чтобы сохранить серию.",
          ) +
          "</p>",
      );
      break;
    case "xp":
      show(
        art("bolt") + state.xp + " XP",
        "<p>" +
          tr(
            "Դաս կամ սխալի ուղղում՝ 20 XP։ Նախագիծ՝ 40 XP։|Lesson or bug fix earns 20 XP. Project earns 40 XP.|Урок или исправление ошибки приносит 20 XP. Проект — 40 XP.",
          ) +
          "</p>",
      );
      break;
  }
}
let audioCtx;
function tone(win = true) {
  if (!state.sound || !window.AudioContext) return;
  audioCtx ??= new AudioContext();
  let osc = audioCtx.createOscillator(),
    gain = audioCtx.createGain(),
    t = audioCtx.currentTime;
  osc.connect(gain).connect(audioCtx.destination);
  osc.frequency.value = win ? 550 : 200;
  osc.frequency.setValueAtTime(win ? 880 : 125, t + 0.08);
  gain.gain.value = 0.06;
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.33);
  osc.start();
  osc.stop(t + 0.34);
}
function party() {
  for (let i = 0; i < 32; i++) {
    let p = document.createElement("i");
    p.className = "confetti";
    p.style.background = ["#35e591", "#febf28", "#4fbfff", "#b979ff"][i % 4];
    modal.append(p);
    p.animate(
      [
        { transform: "translate(0,0)" },
        {
          transform: `translate(${Math.random() * 420 - 210}px,${-70 - Math.random() * 200}px) rotate(270deg)`,
          offset: 0.5,
        },
        { transform: `translate(${Math.random() * 480 - 240}px,140px) rotate(640deg)`, opacity: 0 },
      ],
      850,
    ).onfinish = () => p.remove();
  }
}
async function enter(id) {
  if (id > pos()) return;
  let l = all()[id];
  if (l.kind === "chest") {
    let opened = id < pos();
    if (!opened) {
      await applyAction("chest", null, { id, course: state.course });
      tone();
      currentUnit();
      render();
    }
    show(
      tr(l.title),
      '<div class="reward">' +
        art("chest", 116, "open") +
        "<h1>" +
        (opened ? tr(done) : "+25 " + art("gem", 34)) +
        "</h1>" +
        btn("finish", tr(next), "primary wide") +
        "</div>",
    );
    if (!opened) party();
    return;
  }
  if (!state.super && !state.hearts) return menu("energy");
  game = { id, l, index: id === pos() ? state.partial?.[state.course] || 0 : 0 };
  begin();
}
function step() {
  return game.l.steps[game.index];
}
function begin() {
  let s = step();
  hint = 0;
  let choices = s.type === "order" ? s.answer.split("\n") : [...(s.choices || [])];
  if (choices.length)
    choices.splice(1 + Math.floor(Math.random() * (choices.length - 1)), 0, choices.shift());
  Object.assign(game, { status: "", choices, code: s.start || "", pick: null, drag: null });
  explain();
}
function color(code) {
  return code
    .split(
      /("[^"\n]*"|'[^'\n]*'|\b(?:print|for|in|range|if|def|return|SELECT|FROM|WHERE|int|void|main|color|h1|style|\d+)\b)/g,
    )
    .map((s, i) =>
      i % 2 ? `<span class="tok${/^["']/.test(s) ? 1 : /^\d/.test(s) ? 2 : 0}">${esc(s)}</span>` : esc(s),
    )
    .join("");
}
function numbered(code) {
  return code
    .split("\n")
    .map((l, i) => "<div><em>" + (i + 1) + "</em>" + color(l) + "</div>")
    .join("");
}
const tasks = {
  fill: "Լրացրու բաց թողնված մասը|Fill in the blank|Заполни пропуск",
  order:
    "Դասավորիր տողերը՝ քաշելով կամ սեղմելով երկու տող|Drag lines or tap two to swap|Перетащи строки или нажми на две для обмена",
  edit: "Լրացրու ծրագիրը|Complete the program|Допиши программу",
};
function tipCard() {
  let s = step(),
    actual = game.code,
    expected = s.answer;
  let why =
    s.type === "order"
      ? "Հրամանները սխալ հերթականությամբ են։|The instructions are out of order.|Нарушен порядок команд."
      : s.type === "fill"
        ? "Ընտրված հատվածը չի կատարում այս քայլի պահանջը։|This token does not perform the requested operation.|Этот фрагмент не выполняет нужное действие."
        : "Կոդը տարբերվում է պահանջվող կառուցվածքից։|The code differs from the required structure.|Код отличается от требуемой структуры.";
  if (actual.includes("==") && expected.includes("name ="))
    why =
      "== նշանը համեմատում է երկու արժեք։ Այն փոփոխականին արժեք չի տալիս։|== compares two values. It leaves the variable unchanged.|== сравнивает значения, но не задаёт переменную.";
  else if (s.type === "fill" && s.template.startsWith('___("Hello'))
    why =
      "Python-ը չի ճանաչում այդ անունով ներկառուցված ֆունկցիա։|Python has no built-in function with that name.|В Python нет встроенной функции с таким именем.";
  else if (s.type === "fill" && s.template.includes("4 ___"))
    why = "Այս գործողության արդյունքը 12 չէ։|This operation does not produce 12.|Эта операция не даёт 12.";
  else if (actual.includes("<p>Hello</h1>"))
    why =
      "Պարբերությունը փակել ես վերնագրի թեգով։|A heading tag cannot close a paragraph.|Абзац закрыт тегом заголовка.";
  else if (actual.includes("___")) why = s.tip;
  else if ((actual.match(/"/g) || []).length % 2) why = quote;
  else if (actual.includes("FORM ")) why = select;
  else if (actual.includes("range(2)")) why = loop;
  else if (actual.includes("a[1]")) why = list;
  else if (expected.includes(":\n") && !actual.includes(":\n")) why = colon;
  let line = expected.split("\n").findIndex((l, i) => l.trim() !== actual.split("\n")[i]?.trim()) + 1 || 1;
  let detail =
    s.type === "order"
      ? "Գտիր այն տողը, որն առաջինն է սահմանում արժեք կամ բացում բլոկը։|Start with the definition or opening block.|Начни с определения или открытия блока."
      : s.type === "edit"
        ? `Ստուգիր տողը՝ ${line}։ Համեմատիր այն օրինակի հետ։|Check line ${line} against the example.|Сравни строку ${line} с примером.`
        : "Փորձիր բացառել այն տարբերակը, որը չի համապատասխանում օրինակի գրությանը։|Rule out the option that conflicts with the example syntax.|Исключи вариант, который противоречит синтаксису примера.";
  return (
    '<div class="hint"><b>AI Tutor</b><p>' +
    tr(why) +
    "</p>" +
    (hint === 1
      ? btn("hint", tr("Հաջորդ հուշումը|Next hint|Ещё подсказка"), "secondary")
      : "<p>" + tr(detail) + "</p><pre>" + color(example(s)) + "</pre>") +
    "</div>"
  );
}
function example(s) {
  if (state.course === "SQL") return "SELECT id FROM people WHERE age > 5;";
  if (state.course === "HTML & CSS") return s.tip === css ? "p { color: blue; }" : "<div>Text</div>";
  if (state.course !== "Python") return s.answer.replace("Hi", "Demo");
  if (s.answer.includes("double")) return "def add(x):\n    return x + 1\nprint(add(3))";
  if (s.answer.includes("range")) return "for j in range(4):\n    print(j)";
  if (s.answer.includes("if ")) return "if 2 > 1:\n    print(2)";
  if (s.answer.includes("[")) return "x = [3, 5]\nprint(x[0])";
  return 'city = "Paris"\nprint("City: " + city)';
}
function simulateError(code) {
  if ((code.match(/"/g) || []).length % 2) return 'SyntaxError: "..."';
  if (code.includes("FORM ")) return "Syntax error: FORM";
  if (code.includes("if 3 > 1\n")) return "SyntaxError: line 1";
  if (code === step().start && code.includes("range(2)")) return "0\n1";
  if (code === step().start && code.includes("a[1]")) return "9";
  if (code.includes("<p>Hello</h1>")) return "HTML: <p> ... </h1>";
  return "";
}
function draw() {
  let s = step(),
    g = game,
    ok = g.status === "ok",
    bad = g.status === "bad",
    editMode = s.type === "edit";
  let task = g.l.kind === "bug" ? syntax : tasks[s.type];
  let body = editMode
    ? `<div class="target">${tr("Սպասվող արդյունք|Expected output|Ожидаемый результат")}<pre>${esc(s.out)}</pre></div>
 <div class="editor"><pre id="paint">${numbered(g.code)}\n</pre><textarea aria-label="Code" maxlength="4096" spellcheck="false" autocapitalize="off" autocorrect="off" ${ok ? "readonly" : ""}>${esc(g.code)}</textarea></div>
 <small>Console · ${tr("Սիմուլյացիա|Simulation|Симуляция")}</small><pre class="console">${ok ? esc(s.out) : bad ? esc(simulateError(g.code)) || tr("Կոդը չի համապատասխանում առաջադրանքին։|Code does not match this task.|Код не соответствует заданию.") : "› _"}</pre>`
    : s.type === "fill"
      ? '<pre class="snippet">' +
        numbered(s.template.replace("___", g.code || "___")) +
        '</pre><div class="choices">' +
        g.choices
          .map((v, i) => btn("pick:" + i, esc(v), "secondary " + (v === g.code ? "chosen" : ""), ok))
          .join("") +
        "</div>"
      : g.choices
          .map(
            (v, i) =>
              `<button class="line ${g.pick === i ? "chosen" : ""}" data-act="pick:${i}" draggable="true" ${ok ? "disabled" : ""}>${icon("grip-vertical", 17)}<code>${color(v)}</code></button>`,
          )
          .join("");
  show(
    tr(g.l.title),
    `<div class="row">${bar(g.index + (ok ? 1 : 0), g.l.steps.length)}${art("heart", 21)}${state.super ? "∞" : state.hearts}</div>
 ${btn("explain", icon("book-open", 16) + tr(review), "review")}<div class="teacher">${art("bot", 52, ok ? "win" : bad ? "sad" : g.code ? "think" : "idle")}<div><b>${tr(ok ? correct : bad ? "Կրկին փորձիր|Try again|Попробуй ещё" : task)}</b><p>${tr(s.tip)}</p></div></div>
 ${body}${hint ? tipCard() : ""}<div class="actions">${!ok ? btn("hint", icon("sparkles", 17) + (bad ? tr("Բացատրիր սխալը|Explain error|Объясни ошибку") : "AI Tutor"), "purple") : ""}${btn(ok ? "advance" : "check", ok ? tr(next) : editMode ? "▷ " + tr("Գործարկել|Run|Запустить") : tr("Ստուգել|Check|Проверить"), "primary", s.type === "fill" && !g.code)}</div>`,
    "game " + (bad ? "shake" : ""),
  );
  if (s.type === "order")
    document.querySelectorAll(".line").forEach((b, i) => {
      b.ondragstart = (e) => {
        g.drag = i;
        e.dataTransfer.setData("text/plain", i);
      };
      b.ondragover = (e) => e.preventDefault();
      b.ondrop = (e) => {
        e.preventDefault();
        if (!ok && g.drag !== null) swap(g.drag, i);
      };
    });
  if (editMode) {
    let area = $("textarea"),
      paint = $("#paint");
    area.oninput = () => {
      g.code = area.value;
      paint.innerHTML = numbered(g.code) + "\n";
      area.onscroll();
      $(".teacher .bot").outerHTML = art("bot", 52, "think");
    };
    area.onscroll = () => {
      paint.scrollTop = area.scrollTop;
      paint.scrollLeft = area.scrollLeft;
    };
    area.onkeydown = (e) => {
      if (!["Enter", "Tab"].includes(e.key) || e.shiftKey || ok) return;
      e.preventDefault();
      let last = area.value.slice(0, area.selectionStart).split("\n").pop();
      area.setRangeText(
        e.key === "Tab" ? "    " : "\n" + last.match(/^ */)[0] + (/[:{]\s*$/.test(last) ? "    " : ""),
        area.selectionStart,
        area.selectionEnd,
        "end",
      );
      area.oninput();
    };
  }
}
function swap(a, b) {
  let g = game;
  [g.choices[a], g.choices[b]] = [g.choices[b], g.choices[a]];
  g.pick = null;
  g.drag = null;
  g.status = "";
  draw();
}
async function check() {
  sync();
  if (!state.hearts && !state.super) return menu("energy");
  let s = step();
  if (s.type === "order") game.code = game.choices.join("\n");
  const { ok, earned } = await applyAction("answer", null, {
    course: state.course,
    id: game.id,
    index: game.index,
    code: game.code,
  });
  game.status = ok ? "ok" : "bad";
  game.earned = earned;
  hint = 0;
  tone(ok);
  draw();
  if (ok) party();
}
function advance() {
  if (++game.index < game.l.steps.length) return begin();
  const earned = game.earned;
  render();
  show(
    tr(done),
    '<div class="reward">' +
      art("bot", 105, "win") +
      "<h1>" +
      (earned ? "+" + earned + " XP" : "✓") +
      "</h1>" +
      btn("finish", tr(next), "primary wide") +
      "</div>",
  );
  party();
  tone();
}
async function handleClick(e) {
  if (pending) return;
  let b = e.target.closest("[data-act]");
  if (!b || b.disabled) return;
  let [a, v] = b.dataset.act.split(":"),
    n = Number(v);
  switch (a) {
    case "refresh":
      return location.reload();
    case "explain":
      return explain();
    case "practice":
      stopReading();
      draw();
      modal.scrollTop = 0;
      return;
    case "auto": {
      if (state.narration) player?.pause();
      else if (player) playVoice();
      await applyAction("narration");
      if (!player) return menu("settings");
      b.classList.toggle("enabled", state.narration);
      b.innerHTML = icon(state.narration ? "toggle-right" : "toggle-left", 25) + tr(voiceSetting);
      refresh();
      return;
    }
    case "listen":
      return player.paused ? playVoice() : player.pause();
    case "restart":
      player.currentTime = 0;
      return playVoice();
    case "speed":
      player.playbackRate = { 1: 1.25, 1.25: 1.5, 1.5: 0.8, 0.8: 1 }[player.playbackRate] || 1;
      b.querySelector("b").textContent = player.playbackRate + "×";
      return;
    case "page":
      page = n;
      if (!page) currentUnit();
      window.scrollTo(0, 0);
      break;
    case "level":
      return enter(n);
    case "pick":
      if (step().type === "fill") game.code = game.choices[n];
      else if (game.pick === null) game.pick = n;
      else return swap(game.pick, n);
      game.status = "";
      return draw();
    case "check":
      return check();
    case "advance":
      return advance();
    case "hint":
      hint++;
      draw();
      $(".hint").scrollIntoView({ block: "nearest" });
      return;
    case "sound":
      await applyAction("sound");
      tone();
      render();
      if (modal.open) menu("settings");
      return;
    case "language":
      await applyAction("language", n);
      break;
    case "course":
      await applyAction("course", v);
      page = 0;
      currentUnit();
      break;
    case "unit":
      unitId = n;
      window.scrollTo(0, 0);
      break;
    case "confirm":
      await applyAction("reset");
      unitId = page = 0;
      break;
    case "pack":
      await applyAction("pack", n);
      tone();
      render();
      menu("shop");
      return party();
    case "super":
      await applyAction("super");
      tone();
      if (game && state.super) {
        screen = "";
        render();
        return draw();
      }
      break;
    case "refill":
      if (state.gems >= 20 && state.hearts < 5) {
        await applyAction("refill");
        tone();
        if (game) {
          screen = "";
          render();
          return draw();
        }
      }
      break;
    case "quest": {
      sync();
      let [, k, target] = questData()[n];
      if (state.daily[k] >= target && !state.daily.claimed.includes(k)) {
        await applyAction("quest", k);
        tone();
        render();
        show(tr(daily), "<h1>+10 " + art("gem", 35) + "</h1>");
        return party();
      }
      page = page === 1 ? 0 : 1;
      currentUnit();
      window.scrollTo(0, 0);
      break;
    }
    case "finish":
      page = 0;
      closeModal();
      $(".active")?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    case "close":
      break;
    default:
      return menu(a);
  }
  closeModal();
}
document.addEventListener("click", (e) => handleClick(e).catch(notifyError));
modal.oncancel = (e) => {
  if (pending) {
    e.preventDefault();
    return;
  }
  e.preventDefault();
  closeModal();
};
setInterval(() => {
  if (!pending && (state.daily.date !== date() || (state.hearts < 5 && Date.now() >= state.regen))) {
    render();
    if (screen === "energy" && modal.open) {
      if (game && state.hearts) {
        screen = "";
        draw();
      } else menu("energy");
    }
  }
  if ($("#timer")) $("#timer").textContent = timer();
}, 1000);
boot();
