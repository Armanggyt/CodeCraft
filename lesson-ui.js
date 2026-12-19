let player = null;
const voiceSetting = "Ավտոմատ ընթերցում|Read aloud automatically|Читать автоматически";
const review = "Բացատրություն|Explanation|Объяснение";
function stopReading() {
  if (player) {
    player.pause();
    player = null;
  }
}
function playerStatus() {
  if (!player || !$("#listen")) return;
  const mode = player.paused ? "play" : "pause";
  if ($("#listen").dataset.mode !== mode) {
    $("#listen").dataset.mode = mode;
    $("#listen").innerHTML = icon(mode, 18);
    $("#listen").setAttribute("aria-label", tr(mode === "pause" ? "Դադար|Pause|Пауза" : "Լսել|Play|Слушать"));
    lucide.createIcons();
  }
}
function playVoice() {
  const clip = player;
  voiceContext?.resume().catch(() => {});
  $("#audioWarning").textContent = "";
  clip.play().catch(() => {
    if (clip === player)
      $("#audioWarning").textContent = tr(
        "Սեղմիր լսելու կոճակը։|Press play to listen.|Нажми на кнопку воспроизведения.",
      );
  });
}
function explain() {
  stopReading();
  const id = step().explanation,
    lesson = lessons[id];
  const [first, second] = lesson[3 + state.lang].split("¶");
  const sample =
    id === "quotes" && state.course !== "Python" ? step().answer.replace("Hi", "Blue sky") : lesson[1];
  const lines = lesson[2].split("\n");
  show(
    `<span class="lessonTitle">${tr(lesson[0])}</span>`,
    `<div class="speaker">${mentor()}<button id="listen" data-act="listen"></button></div>
    <details class="lessonMeta"><summary>${state.course} · ${tr(review)} ${game.index + 1}/${game.l.steps.length} ${icon("chevron-down", 16)}</summary>
    <div class="voiceMenu">
    ${btn("auto", icon(state.narration ? "toggle-right" : "toggle-left", 25) + tr(voiceSetting), "auto " + (state.narration ? "enabled" : ""))}
    ${btn("speed", icon("gauge", 19) + tr("Արագություն|Speed|Скорость") + "<b>1×</b>")}
    ${btn("restart", icon("rotate-ccw", 18) + tr("Լսել սկզբից|Play from start|Слушать сначала"))}
    </div></details>
 <small id="audioWarning" role="status"></small>
 <p>${esc(first)}</p>
 <div class="demoCode"><small>${icon("code-xml", 16)} ${tr("Օրինակ|Example|Пример")}</small><pre>${numbered(sample)}</pre>
 <div class="exampleOutput"><small>${icon("terminal", 16)} ${tr("Արդյունք|Result|Результат")}</small><code class="${id === "style" ? "sky" : ""}">${lines.map(esc).join("\n")}</code></div></div>
 <p>${esc(second)}</p>
 <div class="lessonFoot">${btn("practice", tr("Անցնել վարժությանը|Start practice|К заданию") + icon("arrow-right", 18), "primary")}</div>`,
    "explain",
  );
  modal.scrollTop = 0;
  const clip = (player = new Audio("audio/" + ["hy", "en", "ru"][state.lang] + "-" + id + ".mp3?v=mentor2"));
  clip.preload = "auto";
  for (const event of ["timeupdate", "loadedmetadata", "play", "pause", "ended"])
    clip.addEventListener(event, playerStatus);
  clip.onerror = () => {
    if (clip === player)
      $("#audioWarning").textContent = tr("Ձայնագրությունը չի բեռնվել։|Audio unavailable.|Аудио недоступно.");
  };
  animateSpeech(clip);
  playerStatus();
  if (state.narration) playVoice();
}
document.addEventListener(
  "click",
  (e) => {
    const menu = document.querySelector("details.lessonMeta[open]");
    if (menu && !menu.contains(e.target)) menu.open = false;
  },
  true,
);
