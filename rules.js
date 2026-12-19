const catalog = typeof module !== "undefined" ? require("./courses.js") : courses;
const date = (offset = 0) => {
  let d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toDateString();
};
function fresh() {
  return {
    lang: 0,
    course: "Python",
    progress: {},
    xp: 0,
    gems: 50,
    hearts: 5,
    regen: 0,
    streak: 0,
    last: "",
    daily: {},
    sound: true,
    narration: true,
    super: false,
  };
}
function tick(state) {
  if (state.daily.date !== date()) state.daily = { date: date(), xp: 0, levels: 0, bugs: 0, claimed: [] };
  if (![date(), date(-1)].includes(state.last)) state.streak = 0;
  while (state.hearts < 5 && Date.now() >= state.regen) {
    state.hearts++;
    state.regen += 900000;
  }
}
function normalize(code, state) {
  return code
    .trimEnd()
    .split("\n")
    .filter((l) => l.trim())
    .map((l) => {
      let prefix = state.course === "Python" && /^\s/.test(l) ? " " : "";
      return (
        prefix +
        l
          .split(/("[^"]*"|'[^']*')/)
          .map((part, i) =>
            i % 2
              ? JSON.stringify(part.slice(1, -1))
              : part
                  .trim()
                  .replace(/\s*([(){}=+*,;:\[\]<>])\s*/g, "$1")
                  .replace(/\s+/g, " ")
                  .replace(/\b(select|where|from)\b/gi, (m) =>
                    state.course === "SQL" ? m.toUpperCase() : m,
                  ),
          )
          .join("")
      );
    })
    .join(state.course === "SQL" ? " " : "\n")
    .replace(/;$/, "");
}

if (typeof module !== "undefined") module.exports = { fresh, tick, date, normalize, catalog };
