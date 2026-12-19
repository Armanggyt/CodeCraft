// Scalable artwork. Unique gradient IDs keep multiple copies safe in the same document.
let serial = 0;
const landscape = "";
function art(name, size = 26, mood = "idle") {
  const n = "cc" + ++serial;
  const defs = [];
  function paint(colors, radial = false) {
    const id = n + "g" + defs.length;
    const tag = radial ? "radialGradient" : "linearGradient";
    defs.push(
      `<${tag} id="${id}" ${radial ? 'cx=".32" cy=".16" r=".88"' : 'x1=".2" x2=".8" y2="1"'}>${colors
        .split(" ")
        .map((c, i, a) => '<stop offset="' + i / (a.length - 1) + '" stop-color="#' + c + '"/>')
        .join("")}</${tag}>`,
    );
    return "url(#" + id + ")";
  }
  const snow = paint("ffffff f6f8ff d7e3ff 8ca1de", true),
    purple = paint("e5d9ff 9984ff 6746db 34228e", true),
    gold = paint("fff9bf ffdd57 ff9f15 ec5e17"),
    blue = paint("aaf8ff 52deff 3582ff 4e32d2"),
    dark = paint("31437b 182453 091334 050d28", true);
  let body = "";
  switch (name) {
    case "bot": {
      const eye = mood === "sad" ? "#ffaaad" : mood === "think" ? "#ffc963" : "#53f6ff";
      body = `<path d="M50 23V10" stroke="#a7baff" stroke-width="4"/><circle cx="50" cy="8" r="6" fill="${purple}"/><circle cx="49" cy="7" r="3" fill="#aaeaff"/>
 <ellipse cx="50" cy="85" rx="14" ry="11" fill="${purple}"/>
 <path fill="${snow}" d="M29 63Q22 95 50 93Q76 94 72 63Z"/>
 <path d="M44 76L50 81L56 76" fill="none" stroke="#6d5ae4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
 <ellipse cx="18" cy="76" rx="7" ry="14" transform="rotate(29 18 76)" fill="${snow}"/>
 <g class="wave"><ellipse cx="83" cy="70" rx="7" ry="14" transform="rotate(46 83 70)" fill="${snow}"/></g>
 <rect x="4" y="37" width="92" height="24" rx="11" fill="${purple}"/>
 <rect x="11" y="17" width="78" height="55" rx="24" fill="${snow}"/>
 <rect x="20" y="26" width="60" height="39" rx="18" fill="${dark}" stroke="#98b8ff" stroke-width="1.8"/>
 <path d="M26 42Q29 27 55 30Q30 32 26 42" fill="#a4b6ff" opacity=".5"/>
 <g fill="${eye}" class="eyes">${mood === "win" ? '<path d="M31 47q5-14 11 0m16 0q5-14 11 0" fill="none" stroke="cyan" stroke-width="4" stroke-linecap="round"/>' : '<rect x="33" y="37" width="7" height="13" rx="3.5"/><rect x="60" y="37" width="7" height="13" rx="3.5"/>'}</g>
 <path d="${mood === "sad" ? "M45 57q5-7 10 0" : mood === "think" ? "M48 54h5" : "M44 52q6 8 12 0"}" stroke="${eye}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
 <path d="M30 53h5m30 0h5" stroke="#ff97c1" stroke-width="2.5" stroke-linecap="round"/>`;
      break;
    }
    case "avatar":
      body = `<circle cx="50" cy="50" r="49" fill="${purple}"/><circle cx="50" cy="38" r="17" fill="${snow}"/><path d="M18 82Q23 60 50 60T82 82Q50 109 18 82" fill="${snow}"/>`;
      break;
    case "bolt":
      body = `<path d="M60 4Q71-2 67 12L59 38H83Q92 38 85 47L39 96Q29 103 32 89L40 60H16Q8 60 14 52Z" fill="${gold}"/><path d="M59 11L48 42H27Z" fill="#fff6b4"/>`;
      break;
    case "heart":
      body = `<path fill="${paint("ffb2ba ff596e fd3454 c81951", true)}" d="M50 92C-43 32 29-14 50 24C74-15 141 34 50 92"/><path d="M15 38Q16 26 26 24" fill="none" stroke="#ffdcea" stroke-width="6" stroke-linecap="round"/>`;
      break;
    case "fire":
      body = `<path fill="${paint("ffe575 ff942b ff4a19")}" d="M42 2Q70 11 67 47Q77 41 79 32C112 91 44 114 19 78Q3 56 28 29Q29 41 36 42Q48 24 42 2"/><path d="M54 45Q86 83 49 96Q18 86 40 61L43 72Q54 61 54 45" fill="#ffdc4d"/>`;
      break;
    case "gem":
    case "crystal": {
      const p = name === "crystal";
      body = `<path d="M22 12H78L98 42L50 94L2 42Z" fill="${p ? purple : blue}"/>
 <path fill="#fff" opacity=".52" d="M2 42L22 12L32 42L50 94Z"/><path fill="#fff" opacity=".35" d="M22 12H78L68 42L50 12L32 42Z"/>
 <path fill="${p ? "#dcadff" : "#98f3ff"}" d="M32 42H68L50 94Z"/><path fill="#fff" opacity=".72" d="M32 42L50 12L68 42Z"/>
 <path fill="#31159c" opacity=".42" d="M68 42H98L50 94Z"/>`;
      break;
    }
    case "cup":
      body = `<path d="M26 21H7Q7 49 32 51M74 21H93Q93 49 68 51" stroke="${gold}" stroke-width="7" fill="none"/><path fill="${gold}" d="M20 12H80Q80 57 56 62V73L72 79H28L44 73V62Q20 57 20 12"/><rect x="17" y="8" width="66" height="9" rx="4" fill="${gold}"/><path d="M51 21L56 32L68 34L59 42L61 54L50 48L39 54L41 42L32 34L45 32Z" fill="#fff4b0"/><rect x="22" y="78" width="56" height="16" rx="5" fill="#59333f"/><rect x="34" y="81" width="32" height="9" rx="2" fill="${gold}"/>`;
      break;
    case "chest":
      body = `<rect x="10" y="43" width="80" height="47" rx="9" fill="${purple}" stroke="#ffa83d" stroke-width="5"/><path class="${mood === "open" ? "lid" : ""}" d="M7 48V37Q7 15 27 15H73Q93 15 93 37V48Z" fill="${purple}" stroke="#ffbe44" stroke-width="6"/><path d="M24 18V88M76 18V88" stroke="${gold}" stroke-width="8"/><rect x="37" y="39" width="26" height="24" rx="6" fill="${gold}"/><circle cx="50" cy="50" r="5" fill="#5c3263"/>`;
      break;
    case "planet":
    case "moon": {
      let big = name === "planet";
      const shade = paint(
        big ? "ffe7ca f39898 b65ec4 642ca1 22174f" : "b0e9ff 628eff 5750ca 252366 151733",
        true,
      );
      body = `<g transform="rotate(${big ? -24 : 24} 50 50)"><circle cx="50" cy="50" r="32" fill="${shade}"/>
 <path d="M21 36q29 12 58 0M18 48Q50 63 82 48M23 67Q50 79 77 67" fill="none" opacity=".12" stroke="white" stroke-width="4"/>
 ${big ? '<path d="M18 44C-38 70 138 70 82 44" stroke="#f0a7ec" stroke-width="4" fill="none"/><path d="M18 43C-52 78 152 78 82 43" stroke="#ca75ff" stroke-width="1" fill="none"/>' : '<circle cx="83" cy="25" r="7" fill="' + snow + '"/>'}</g>`;
      break;
    }
  }
  return `<svg aria-hidden="true" class="sprite ${name} ${mood}" width="${size}" viewBox="0 0 100 100"><defs>${defs.join("")}</defs>${body}</svg>`;
}
function terrain(_, seed) {
  return art(seed === 9 ? "planet" : "moon", "100%");
}
