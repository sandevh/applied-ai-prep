# Applied AI — exam study guide

A from-zero course for the Applied AI (6COSC020W) In-Class Test, with two ways to study the same material. You pick one on the home page and can switch at any time from the sidebar:

- **Interactive lessons:** every week (and the maths toolkit) is split into short 10–15 minute lessons. Each one explains an idea step by step, asks you to guess or calculate before moving on, and links short videos. Each week also has a practice page that generates fresh numbers for every calculation type, with worked solutions.
- **Textbook chapters:** the original long chapters, one per week, with worked examples, interactive tools (search visualiser, minimax/alpha-beta solver, CNF converter, resolution prover, gradient descent, Gini, k-means, perceptron, convolution/pooling, Q-learning) and theory questions with full worked answers (`wXX-book.html`).

Both share the exam-style question bank (with a “harder than the mocks” set and timed practice ICTs), both mocks with worked solutions, the 05/12/2026 Zoom session paper, the 06/12/2026 team session paper, the official past papers (ICT 2025, ICT 2024 questions 1–14, the 2024 Mock Test 1, ICT 2 December 2023, the 2022 mock and ICT 2021) with worked answers, and a cheat sheet.

Open `index.html`, or visit the [Applied AI Prep - GitHub Pages Site](https://sandevh.github.io/applied-ai-prep/). Progress, and your choice of lessons or chapters, are stored only in your own browser.

## Layout

| Files | What they are |
|---|---|
| `wXX.html` | week hub: lesson list and exam corner |
| `wXX-N.html` | lesson N of week XX |
| `wXX-practice.html` | practice drills and that week's exam-style questions |
| `wXX-book.html` | the textbook chapter for week XX |
| `assets/lesson.js`, `assets/lesson.css` | lesson engine: steps, questions, maths (KaTeX), videos |
| `assets/drill.js`, `assets/drills-wXX.js` | practice generators |
| `assets/app.js` | sidebar, progress, quiz engine, and the lessons/textbook switch |
| `assets/zoom.js` | the 05/12/2026 Zoom session paper (17 questions), shown on `practice.html` |
| `assets/team.js` | the 06/12/2026 team session paper (30 questions), shown on `practice.html` |
| `past-papers.html`, `assets/past.js` | official past papers with worked answers; questions on topics no longer taught are marked `offsyl:true` and shown with an “Off-syllabus” label |
