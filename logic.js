// ClearStep core logic: fully local, no API keys, no network calls.
(function (root) {
  const STOP = new Set("the a an and or of to in is are was were be been for on with as by at from that this it its into than then so such can will would should may might also more most other some any each about over under between through during before after".split(" "));
  function sentences(text) {
    return (text.match(/[^.!?\n]+[.!?]?/g) || []).map(s => s.trim()).filter(s => s.length > 12);
  }
  function keywords(text, n = 8) {
    const freq = {};
    (text.toLowerCase().match(/[a-z][a-z-]{3,}/g) || []).forEach(w => {
      if (!STOP.has(w)) freq[w] = (freq[w] || 0) + 1;
    });
    return Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, n).map(([w]) => w);
  }
  // Stress-aware chunking: higher stress -> smaller steps, shorter focus block.
  function plan(text, stress) {
    const s = sentences(text);
    const perChunk = stress >= 4 ? 1 : stress === 3 ? 2 : 3;
    const chunks = [];
    for (let i = 0; i < s.length; i += perChunk) chunks.push(s.slice(i, i + perChunk));
    return {
      chunks,
      keywords: keywords(text),
      focusMinutes: stress >= 4 ? 10 : stress === 3 ? 15 : 25,
      breakMinutes: stress >= 4 ? 10 : 5,
      advice: stress >= 4
        ? "One sentence at a time. Read it aloud, then take a real break — no new input."
        : stress === 3
          ? "Two sentences per step. Say each step back in your own words before moving on."
          : "Three sentences per step. Skim the keywords first, then read for detail."
    };
  }
  // Extractive cloze cards: blank out a keyword so recall is active, not passive.
  function clozeCards(text, max = 6) {
    const keys = keywords(text, 12);
    const cards = [];
    for (const sentence of sentences(text)) {
      const hit = keys.find(k => new RegExp("\\b" + k + "\\b", "i").test(sentence));
      if (hit && cards.length < max) {
        cards.push({
          prompt: sentence.replace(new RegExp("\\b" + hit + "\\b", "i"), "_____"),
          answer: hit
        });
      }
    }
    return cards;
  }
  const api = { sentences, keywords, plan, clozeCards };
  if (typeof module !== "undefined") module.exports = api;
  root.ClearStep = api;
})(typeof window !== "undefined" ? window : globalThis);
