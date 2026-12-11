# ClearStep

Dense notes in. Small, finishable steps out. Nothing leaves your browser.

Built solo for **Ryze Hacks 2026** (Accessible Education + Student Wellbeing
and Productivity tracks), 10–17 December 2026.

## The problem

When a student is already stressed, a wall of lecture notes is not just hard
to read — it is a reason to give up before starting. Most study tools assume
a calm, focused reader and hand back even more text.

## What ClearStep does

1. **Stress check-in first.** A 1–5 slider changes everything downstream:
   step size (3 sentences → 1 sentence), focus block (25 → 10 minutes) and
   break length. The tool adapts to the student, not the other way round.
2. **Chunked reading.** Notes are split into numbered steps with generous
   spacing and a dyslexia-friendly typeface, each with a "mark done" state
   so progress is visible.
3. **Key ideas up front.** Local keyword extraction shows what the passage
   is about before reading it.
4. **Read aloud.** Built-in browser text-to-speech reads each step, for
   students who learn better by listening or struggle with print.
5. **Active recall cards.** Extractive cloze cards blank out a key term so
   students retrieve instead of re-reading.
6. **Focus timer with a real break.** When the block ends, ClearStep tells
   you to stand up and step away — rest is part of the design.

## Privacy and cost

Everything runs locally in the browser. No account, no API key, no network
calls, no data collection. That matters for students on shared devices or
with no budget for subscriptions.

## Run it

Open `index.html` in any modern browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Run the logic tests with `node test.js`.

## How it was built

Plain HTML, CSS and JavaScript — no frameworks, no build step. Core logic
(sentence splitting, keyword extraction, stress-aware planning, cloze-card
generation) lives in `logic.js` and is covered by `test.js`.

**AI disclosure:** an AI coding assistant (Muse) helped write and test
this code during the hackathon period. The app itself uses no AI model and
no external API; all processing is deterministic and local, which is a
deliberate choice for privacy, cost and reliability.

## What's next

- PDF/slide text import
- Spaced-repetition scheduling for recall cards
- More languages for keyword extraction and read-aloud
