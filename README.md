# Gym training for fat loss, 8 weeks

An 8-week gym program: five days a week, push / pull / legs+abs / upper / lower, in English with Arabic underneath.

`index.html` is the whole site: one file, no build step, no CDN, no external fonts or scripts. Open it directly or serve it from GitHub Pages.

## What it does

- 40 sessions across 8 weeks, one movement per screen, with a drawing, a cue and a rest timer.
- Reps count up as you tap, and every set has its own weight box. Weights and progress are saved in the browser (`localStorage`), so they are still there next time.
- Tests at the start, week 4 and week 8, with the change between them.
- A "Your day" page that puts the session next to the meals of a day.

## Editing

The content lives in the `window.__DATA__` object in `index.html`: exercises, days, weeks, tests, coach notes. Everything on the page is drawn from it, so text changes are safe to make by hand.

## Deploying

Push `index.html` to the `main` branch. GitHub Pages serves it from the repository root.
