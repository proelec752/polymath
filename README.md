# ∑ Polymath — Learn Math, Physics, Electricity & English

A free, fast learning platform for curious minds. It covers the formulas, the theorems, the people who discovered them, and the habits that make your mind sharper.

## What's inside

| Section | Content |
|---|---|
| **Mathematics** | 86 formulas & theorems: algebra, geometry, trigonometry, calculus, vector calculus, linear algebra, complex numbers, Fourier/Laplace, probability, number theory |
| **Physics** | 79 formulas: kinematics, Newton, energy, gravitation, waves, thermodynamics, Maxwell's equations, optics, relativity, quantum, fluids + fundamental constants |
| **Electrical Engineering** | 105 formulas (DC, AC, power, three-phase, transformers, machines, electronics, installation), **174 bilingual EN ⇄ FR terms**, SI units, and **13 live calculators** (Ohm, resistor colour code, series/parallel, divider, RC/RL, resonance, AC power, PF correction, voltage drop, motor, transformer, energy cost, LED) |
| **English** | 124 advanced words (with French translation, CEFR level, pronunciation), 40 idioms, 40 phrasal verbs, false friends, grammar, and a **live dictionary** for any word |
| **Hall of Fame** | 66 mathematicians, physicists and electrical pioneers, with their formula, story, quote, portrait and live Wikipedia biography |
| **Mind & Growth** | Evidence-based methods for learning, memory, intelligence, reflexes, habits, productivity, motivation and brain health |
| **Brain Gym** | Reaction-time test, 60-second speed math, digit-span memory test, Pomodoro timer, habit tracker |
| **Practice** | Spaced-repetition flashcards (Leitner boxes) and quizzes across 7 decks |
| **Infinite Explorer** | Search all of Wikipedia, open random science articles, search millions of books on Open Library and free classics on Project Gutenberg |
| **Resources** | 85+ hand-picked free textbooks, courses, YouTube channels, simulators and references |

You also get global search (`Ctrl + K` or `/`), favourites, XP, levels, a daily streak, and light/dark mode. Your progress is saved in your browser.

## Run it

It's a static site, so no build step and no dependencies.

```bash
python -m http.server 8000
# then open http://localhost:8000
```

Or just open `index.html` in a browser. The live features (Wikipedia, dictionary, books) need an internet connection.

## Structure

```
index.html          app shell
css/style.css       design system (light + dark)
js/app.js           router, pages, search, flashcards, quiz, explorer
js/calculators.js   electrical engineering calculators
js/gym.js           brain-training games, Pomodoro, habit tracker
js/data/*.js        all learning content (easy to extend)
```

To add content, append entries to the files in `js/data/`. Formulas use LaTeX (rendered with KaTeX).
