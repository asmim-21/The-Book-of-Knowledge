// "Listen" button: reads the page aloud with the browser's own speech engine.
// Only voices that run on the device are used, so the text is never sent anywhere.
(() => {
  const btn = document.getElementById("listen"), synth = window.speechSynthesis;
  if (!btn || !synth || !window.SpeechSynthesisUtterance) return;
  const label = btn.querySelector("span");

  const pickVoice = () => {
    const local = synth.getVoices().filter(v => v.localService && /^en\b/i.test(v.lang.replace("_", "-")));
    // macOS lists novelty voices first, so prefer the default or a known natural one
    return local.find(v => v.default) || local.find(v => /^(Samantha|Daniel|Karen|Moira|Microsoft)/.test(v.name)) || local[0];
  };

  // The title, summary and body, one sentence at a time (browsers can cut long passages short).
  const sentences = () => {
    const blocks = [];
    let last = null;
    for (const part of document.querySelectorAll(".entry-head h1, .entry-head .lead, .prose")) {
      const walk = document.createTreeWalker(part, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) {
        const el = walk.currentNode.parentElement;
        if (el.closest("pre, svg, script, style, [aria-hidden=true]")) continue;
        const block = el.closest("h1, h2, h3, h4, h5, h6, p, li, blockquote, td, th, figcaption, div, article");
        if (block !== last) { blocks.push(""); last = block; }
        blocks[blocks.length - 1] += walk.currentNode.data;
      }
    }
    return blocks.flatMap(b => b.replace(/\s+/g, " ").trim().split(/(?<=[.!?]["'”’)]*) (?=["'“‘(]*[A-Z])/)).filter(s => /[\p{L}\p{N}]/u.test(s));
  };

  let queue = [], at = 0, playing = false, voice = null, current = null;
  const show = text => { label.textContent = text; btn.classList.toggle("on", playing); };

  const next = () => {
    if (at >= queue.length) { playing = false; at = 0; return show("Listen"); }
    const u = current = new SpeechSynthesisUtterance(queue[at]);
    u.voice = voice;
    u.lang = voice.lang;
    // events from a sentence we have already stopped are ignored
    u.onend = () => { if (playing && u === current) { at++; next(); } };
    u.onerror = () => { if (playing && u === current) stop("Listen"); };
    synth.speak(u);
  };
  // Pausing stops and remembers the sentence: the engine's own pause is unreliable on phones.
  const stop = text => { playing = false; current = null; synth.cancel(); show(text); };

  btn.addEventListener("click", () => {
    if (playing) return stop("Resume");
    voice = pickVoice();
    if (!voice) return show("No on-device voice found");
    if (!queue.length) queue = sentences();
    playing = true;
    show("Pause");
    next();
  });

  synth.getVoices(); // some browsers only start loading voices when first asked
  addEventListener("pagehide", () => { if (playing) stop("Resume"); });
  btn.hidden = false;
})();
