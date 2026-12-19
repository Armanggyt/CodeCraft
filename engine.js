// Shared by the offline guest mode and the server. Clients submit actions, never XP balances.
const rules =
  typeof module === "undefined" ? { fresh, tick, date, normalize, catalog } : require("./rules.js");
function runAction(state, { action, value, course, id, index, code }) {
  rules.tick(state);
  const day = state.daily;
  function ensure(valid) {
    if (!valid) throw new Error("invalid action");
  }
  let ok,
    earned = 0;
  switch (action) {
    case "answer":
    case "chest": {
      ensure(course === state.course && Number.isInteger(id) && id >= 0);
      const level = rules.catalog[course].flatMap((u) => u.levels)[id],
        position = state.progress[course] || 0;
      ensure(level && id <= position);
      if (action === "chest") {
        ensure(level.kind === "chest");
        if (id === position) {
          state.gems += 25;
          state.progress[course] = id + 1;
        }
        break;
      }
      ensure(state.super || state.hearts > 0);
      ensure(
        level.steps &&
          Number.isInteger(index) &&
          level.steps[index] &&
          typeof code === "string" &&
          code.length <= 4096,
      );
      const step = level.steps[index];
      const passed = state.partial?.[course] || 0;
      ensure(id < position || index <= passed);
      ok =
        step.type === "edit"
          ? rules.normalize(code, state) === rules.normalize(step.answer, state)
          : code === (step.type === "fill" ? step.choices[0] : step.answer);
      if (!ok && !state.super) {
        if (state.hearts === 5) state.regen = Date.now() + 900000;
        state.hearts--;
      }
      if (ok && id === position) {
        state.partial ??= {};
        state.partial[course] = Math.max(index + 1, passed);
        if (index + 1 === level.steps.length) {
          state.partial[course] = 0;
          state.progress[course] = id + 1;
          earned = level.kind === "project" ? 40 : 20;
          state.xp += earned;
          day.xp += earned;
          day.levels++;
          if (level.kind === "bug") day.bugs++;
          if (state.last !== rules.date()) {
            state.last = rules.date();
            state.streak++;
          }
        }
      }
      break;
    }
    case "quest":
      ensure(
        ["levels", "xp", "bugs"].includes(value) &&
          day[value] >= { levels: 3, xp: 50, bugs: 1 }[value] &&
          !day.claimed.includes(value),
      );
      day.claimed.push(value);
      state.gems += 10;
      break;
    case "course":
      ensure(typeof value === "string" && Object.hasOwn(rules.catalog, value));
      state.course = value;
      break;
    case "language":
      ensure([0, 1, 2].includes(value));
      state.lang = value;
      break;
    case "sound":
    case "super":
    case "narration":
      state[action] = !state[action];
      break;
    case "pack":
      ensure([50, 100, 300].includes(value));
      state.gems += value;
      break;
    case "refill":
      ensure(state.gems >= 20 && state.hearts < 5);
      state.gems -= 20;
      state.hearts = 5;
      break;
    case "reset":
      state = rules.fresh();
      rules.tick(state);
      break;
    default:
      ensure(false);
  }
  return { state, ok, earned };
}
if (typeof module !== "undefined") module.exports = runAction;
