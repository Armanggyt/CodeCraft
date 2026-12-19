// The jaw, eyes and head are independently animated parts of the illustration.
function mentor() {
  return `<svg viewBox="0 0 160 160" class="mentor" aria-hidden="true">
 <defs>
 <linearGradient id="coat" x2=".5" y2="1"><stop stop-color="#5af1e1"/><stop offset="1" stop-color="#168896"/></linearGradient>
 <radialGradient id="skin" cx=".43" cy=".35" r=".7"><stop stop-color="#ffe0b0"/><stop offset=".68" stop-color="#ffb781"/><stop offset="1" stop-color="#ef8566"/></radialGradient>
 <linearGradient id="silver" x1=".35" x2=".7" y2="1"><stop stop-color="#fffdf3"/><stop offset=".48" stop-color="#f6f6ff"/><stop offset="1" stop-color="#a5b7db"/></linearGradient>
 <radialGradient id="halo"><stop stop-color="#bbb6ff"/><stop offset="1" stop-color="#6055c1"/></radialGradient>
 <clipPath id="bust"><circle cx="80" cy="85" r="73"/></clipPath>
 </defs>
 <circle cx="80" cy="85" r="73" fill="url(#halo)" stroke="#b7abff" stroke-width="3"/>
 <g clip-path="url(#bust)">
 <path d="M11 164Q17 106 80 112Q144 107 149 164" fill="url(#coat)"/>
 <path d="M48 116L80 156L112 116" fill="#343385"/>
 <path d="M42 121L62 145L81 126L99 145L117 119L80 107" fill="#fff"/>
 </g>
 <g class="mentorHead">
 <path fill="url(#silver)" d="M22 84Q7 70 19 57Q9 31 33 30Q36 14 54 18Q70 5 85 14Q111 8 119 25Q146 25 139 50Q154 64 135 85Z"/>
 <ellipse cx="27" cy="82" rx="13" ry="16" fill="url(#skin)"/><ellipse cx="134" cy="82" rx="13" ry="16" fill="url(#skin)"/>
 <path d="M22 86Q23 76 30 81M139 86Q138 76 131 81" fill="none" stroke="#d6765b" stroke-width="4" stroke-linecap="round"/>
 <rect x="28" y="19" width="104" height="108" rx="49" fill="url(#skin)"/>
 <path fill="url(#silver)" d="M26 74Q8 49 33 26Q28 14 55 12Q72 1 90 9Q115 1 124 19Q142 40 132 70L124 58Q122 42 111 35Q98 49 70 43Q85 40 87 31Q60 48 43 36Q36 44 36 62Z"/>
 <path d="M42 26Q54 15 74 17M82 16Q102 8 115 20" fill="none" stroke="white" stroke-width="5" stroke-linecap="round" opacity=".9"/>
 <g fill="#fa7f6c" opacity=".57"><ellipse cx="47" cy="91" rx="13" ry="7"/><ellipse cx="114" cy="91" rx="13" ry="7"/></g>
 <path d="M40 62Q46 49 62 54M99 54Q113 49 120 62" fill="none" stroke="#aa695a" stroke-width="7" stroke-linecap="round"/>
 <path d="M40 60Q46 47 62 52M99 52Q113 47 120 60" fill="none" stroke="#fffaf2" stroke-width="8" stroke-linecap="round"/>
 <g class="mentorEyes" fill="#3d2938"><ellipse cx="55" cy="76" rx="5" ry="7"/><ellipse cx="105" cy="76" rx="5" ry="7"/>
 <circle cx="56" cy="73" r="2" fill="white"/><circle cx="106" cy="73" r="2" fill="white"/></g>
 <g stroke="#392c48" stroke-width="4" fill="#fff" fill-opacity=".07">
 <circle cx="53" cy="77" r="20"/><circle cx="107" cy="77" r="20"/>
 <path d="M73 76Q80 70 87 76M33 74L24 71M127 74L136 71" fill="none"/></g>
 <path d="M39 74Q42 65 51 63M93 74Q96 65 105 63" fill="none" stroke="white" opacity=".75" stroke-linecap="round" stroke-width="3"/>
 <path fill="url(#silver)" d="M29 87Q35 101 54 99L81 91L111 100Q126 98 131 87Q137 115 119 123Q117 135 104 134Q94 146 80 142Q57 145 53 132Q41 134 38 121Q26 116 29 87"/>
 <g class="mentorMouth"><path d="M61 105Q80 110 99 105Q95 123 80 123Q65 123 61 105" fill="#64253d"/>
 <path d="M70 120Q80 111 90 120Q81 126 70 120" fill="#f68188"/>
 <path d="M66 105H94L92 110Q80 115 68 110" fill="white"/></g>
 <path d="M80 92Q68 83 58 96Q50 105 42 102Q61 121 80 103Q103 119 118 102Q109 105 102 96Q93 84 80 92" fill="url(#silver)"/>
 <ellipse cx="80" cy="89" rx="13" ry="10" fill="url(#skin)"/>
 <path d="M73 87Q76 83 80 84" stroke="#fff3d0" stroke-width="3" fill="none" stroke-linecap="round"/>
 </g></svg>`;
}

let voiceContext, frameId;
function animateSpeech(clip) {
  const face = $(".mentor"),
    mouth = $(".mentorMouth");
  let analyser, samples;
  if (online && window.AudioContext) {
    try {
      voiceContext ??= new AudioContext();
      voiceContext.resume().catch(() => {});
      analyser = voiceContext.createAnalyser();
      analyser.fftSize = 512;
      const source = voiceContext.createMediaElementSource(clip);
      source.connect(voiceContext.destination);
      source.connect(analyser);
      samples = new Float32Array(analyser.fftSize);
    } catch {
      analyser = null;
    }
  }
  function animate() {
    if (player !== clip || clip.paused) return;
    let open = 0;
    if (analyser) {
      analyser.getFloatTimeDomainData(samples);
      for (const v of samples) open += v * v;
      open = Math.min(1, Math.sqrt(open / samples.length) * 8);
    } else open = Math.abs(Math.sin(clip.currentTime * 15));
    mouth.style.setProperty("--jaw", 0.33 + open * 0.94);
    frameId = requestAnimationFrame(animate);
  }
  clip.onplaying = () => {
    if (player !== clip) return;
    face.classList.add("speaking");
    cancelAnimationFrame(frameId);
    animate();
  };
  clip.onpause = () => {
    face.classList.remove("speaking");
    mouth.style.removeProperty("--jaw");
  };
}
