# Anima

Psychology read with St Thomas Aquinas. A free, installable web app that works offline. Every topic puts modern psychological science (evidence, diagnosis, treatment, effect sizes) beside Thomistic anthropology (the soul and its powers, the passions, habits and virtue), and says honestly where they meet and where they differ.

Live site: https://joshua-new-and-improved.github.io/golden-chain/anima/

A sister to [Golden Chain](https://joshua-new-and-improved.github.io/golden-chain/).

## Version 1

- **30 daily readings** that follow the liturgical year (Advent, Christmas, Ordinary Time, Lent, Easter), each with six cards: the idea, the evidence (with a strength badge), the Thomistic lens, in the clinic, practice, and go deeper.
- **Three reading levels:** Plain, Student and Clinical.
- **Academy:** five tracks, 43 lessons, all with quizzes:
  - Thomistic psychology (9 lessons, ST I qq.75–89 and I-II qq.22–67)
  - Core psychology (7): learning, cognition, emotion, development, attachment, social psychology, mind and brain
  - Clinical disorders (15): anxiety, depression, ADHD, trauma and PTSD, bipolar disorder, autism in educational settings
  - Therapy and assessment (7): CBT and REBT, behavioural activation, exposure, EMDR, alliance and outcome, psychometrics, HPCSA ethics
  - Integration (5): the Catholic Christian Meta-Model, Catholic pioneers, scrupulosity and OCD, spiritual direction, Catholic clients
- **Weekly series:** *Aquinas on anger* and *Inside a panic attack*.
- **Glossary** with tap-to-define terms, **Life's questions**, search, progress and streaks, night mode, and share cards for Instagram and WhatsApp.
- **Need help now?** on every page, with South African helplines (checked 8 December 2026).

## Structure

- `index.html`, `app.css`, `app.js`: the app shell and engine (hash routes, level switch, progress in `localStorage`, liturgical calendar, share cards).
- `src/*.js`: content. `python3 build.py` bundles it into content-hashed `packs/`, updates `app.js`, cache-busts `index.html` and writes `sw.js` from `sw.src.js`.
- `fonts/`: Newsreader and Atkinson Hyperlegible (SIL Open Font License), served locally so the app works offline.

## Content rules

Evidence comes from meta-analyses, randomised trials and guidelines where possible, with author, year and DOI. Numbers come from published abstracts. Diagnostic criteria and test items are summarised, never reproduced. Aquinas is cited by part, question and article; lines not marked as quotations are paraphrases.

Anima is education, not therapy or diagnosis. AI-assisted study aid; not an official Church resource.
