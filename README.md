# NETworking: NetLingo

A Duolingo-style learning game for computer networking. It covers all 18 topics of the networking exam outline
(*Networking_Exam_Ivo.pdf*) and links each topic to the matching
[PowerCert Animated Videos](https://www.youtube.com/@PowerCertAnimatedVideos).

Plain HTML/CSS/JS with no build step, so it runs directly on GitHub Pages and works on phones and desktops.

## What's inside

| Area | What you get |
| --- | --- |
| **Learn** (path) | 8 units, 18 topics, bottom-up through the OSI model. Each topic earns 0-3 stars. |
| **Topic page** | What / why / how / where, which OSI and TCP/IP layers, building blocks, key numbers, exam traps, a collapsible concept map, EN/LV key terms, related topics and a PowerCert video link. |
| **Lessons** | 6 exercise types: multiple choice, true/false, match pairs, put in order, sort into groups, type the answer. Wrong answers come back at the end of the lesson. |
| **Map** | Every topic placed on the OSI ↔ TCP/IP model (PDU, addressing, devices, protocols per layer), cross-layer topics, and the path of one web request through every topic. |
| **Arcade** | Binary Blitz, Hex Hop, Port Rush, Layer Drop, Address Sorter, IPv6 Squeeze, Switch Brain, TCP or UDP?, and a Cisco **IOS Terminal** simulator with missions. |
| **Exam** | 15 / 30 / 60-question mock exams with a per-topic breakdown and explanations for every miss. |
| **Me** | XP, levels, day streak, daily goal, mistake bank, language, theme (auto/light/dark), Latvian terms toggle, sound. |
| **Languages** | English and Latvian (UI, all lessons, games and the IOS simulator). Switch with **EN / LV** in the header or in settings. |

Progress is stored in the browser (`localStorage`), so there's no backend.

## Run locally

Any static server works:

```bash
npx serve .
# or
python -m http.server 8000
```

Then open http://localhost:8000. You can also open `index.html` directly in a browser.

## Deploy to GitHub Pages

1. Push this repo to GitHub (branch `main`).
2. In the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The workflow in `.github/workflows/pages.yml` deploys on every push to `main`
   (or run it manually from the **Actions** tab).

Alternative without Actions: set **Source** to *Deploy from a branch* with `main` and `/ (root)`.

## Project structure

```
index.html              app shell
css/styles.css          all styles (mobile-first, dark mode)
js/data/units.js        units, OSI layer reference, video links
js/data/topics-*.js     the 18 topics: anatomy, concept map, terms, questions
js/i18n.js              language detection, NET.t() and content overlays
js/locales/lv/          Latvian: ui.js (interface strings), units.js, topics-*.js
js/arcade.js            timed mini-games and their runner
js/ios-sim.js           Cisco IOS CLI simulator
js/app.js               router, state, lesson engine, all views
```

## Adding content

Each topic in `js/data/topics-*.js` has a `questions` array. Supported question shapes:

```js
{ t: "mc",    q: "Question?", o: ["correct", "wrong", "wrong"], a: 0, x: "optional explanation" }
{ t: "tf",    q: "Statement.", a: true }
{ t: "match", q: "Match...", p: [["left", "right"], ...] }
{ t: "order", q: "Order...", o: ["first", "second", "third"] }
{ t: "sort",  q: "Sort...", b: ["Bucket A", "Bucket B"], i: [["item", 0], ["item", 1]] }
{ t: "type",  q: "Type...", a: ["accepted", "alternatives"], ph: "placeholder" }
```

Options are shuffled automatically, so for `mc` you can always put the correct answer first.

## Localization

English is the source language. The language is picked from `?lang=lv`, then the saved setting, then the browser's
preferred languages; the choice is stored in `localStorage`.

- **Interface strings** are wrapped in `tr("English text")`. Add the translation to `js/locales/<lang>/ui.js`
  with the English text as the key. `{name}` placeholders must be kept. Missing keys fall back to English.
- **Content** (units, layers, topics) is translated with overlays that mirror the English data:

  ```js
  Object.assign(NET.locale("lv").topics, {
    dns: {
      title: "DNS sistēma",
      parts: [["Rekursīvais DNS", "..."], [, "only the description"]], // holes keep the English value
      terms: [[, , "translated definition"]],                           // [en, lv, definition]
      questions: [{ q: "...", o: ["...", "..."] }]                      // same order as the English questions
    }
  });
  ```

  Only strings are replaced and arrays merge by index, so translations can never change which answer is correct.
  Accepted `type` answers are added to the English ones (e.g. `a: ["tilts"]`).

To add a language: add its code to `LANGS` in `js/i18n.js` and `LANG_NAMES` in `js/app.js`, create
`js/locales/<lang>/`, and add the new scripts to `index.html` before `js/arcade.js`.
