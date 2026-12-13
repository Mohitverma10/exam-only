# BCA V (AI-ML) easy notes

A static study app for BCA semester V (AI-ML) exams: notes in simple Hinglish with English exam points, diagrams, topic quizzes, exam-pattern Q&A with a mock-paper timer, and a day-by-day study plan.

- `index.html` – the notes app (loads its content from `data/`)
- `plan.html` – the study plan
- `data/` – notes (`lsm.js`, `cloud.js`, …), definitions (`defs.js`), quizzes (`q-*.js`) and exam Q&A (`x-*.js`)

No build step: deploy the folder as a static site (Vercel framework preset "Other").

Progress ticks and quiz scores are saved in the browser's local storage only.
