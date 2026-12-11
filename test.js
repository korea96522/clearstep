const assert = require("assert");
const { plan, clozeCards, keywords } = require("./logic.js");
const text = "Photosynthesis converts sunlight and carbon dioxide into glucose and oxygen in green plants. Chlorophyll absorbs blue and red light inside the chloroplast. The Calvin cycle fixes carbon dioxide into organic molecules using ATP. Limiting factors control the rate of photosynthesis in leaves.";

const calm = plan(text, 1), stressed = plan(text, 5);
assert.ok(stressed.chunks.length > calm.chunks.length, "higher stress -> smaller steps");
assert.strictEqual(stressed.focusMinutes, 10);
assert.strictEqual(calm.focusMinutes, 25);
assert.ok(keywords(text).includes("photosynthesis"));
const cards = clozeCards(text);
assert.ok(cards.length >= 2 && cards.every(c => c.prompt.includes("_____") && c.answer));
assert.deepStrictEqual(plan("", 3).chunks, []);
console.log("ALL TESTS PASSED");
console.log(JSON.stringify({ calmChunks: calm.chunks.length, stressedChunks: stressed.chunks.length, keywords: keywords(text), sampleCard: cards[0] }, null, 2));
