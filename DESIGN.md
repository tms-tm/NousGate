# NousGate design system

**Idea:** a paper theatre turned circuit lab, in deep indigo and violet. Every piece is a die-cut card: an ink outline, then a white paper rim, then a soft drop (a blue glow at night). Pieces stand on a stage with violet velvet curtains threaded with cyan traces (the header and its scalloped valance), logic gates hung on strings as props, chip-shaped flats with LEDs, and planks with glowing seams (the footer). The back wall is a faint circuit grid. Motion is smooth with a small spring. Text always sits on flat paper; the scenery and the checkered wall are never behind body text.

The look is inspired by storybook paper-craft games, but every character, logo and scene here is original. Do not copy any game's characters, mushrooms, logos or levels.

**Paper recipe:** pieces standing on the backdrop use `--sh-cut-sm / --sh-cut / --sh-cut-lift` (white rim ring + rim edge + soft drop). Pieces inside a sheet use `--sh-1/2/3` (a card-thickness edge). SVG figures use `NG.cut(fig)`, which stacks the same drawing as a drop, a rim edge and a white rim under the art. Titles use `--cut-text` (ink ring + white ring in `text-shadow`).

**Night and day:** the indigo night lab (dark) is the default, with stars in the scene. Day (light) is the same lab with the lights up: periwinkle wall and a lilac sky. Scene colours are the `--sc-*` tokens.

Files: `style.css` (tokens + every component), `app.js` (shell + behaviour, global `NG`), `labs.js` (circuit models, live labs and worked-example generators), `lesson.js` (the teacher-led lesson engine), `modules/lessons/*.js` (lesson data), `index.html` (home + module trail), `modules/_template.html` (module skeleton), `styleguide.html` (every component and state), `tools/` (Node checks for lesson data and coverage; not loaded by the site). No build step and no external files.

## Tokens (all in `:root` / `[data-theme]` in style.css)

| Prefix | What | Notes |
|---|---|---|
| `--p-*` | Raw palette: ink `#1b1d3a`, cyan (sky) `#4fb3f2`, cobalt (royal) `#3f5fe6`, tomato `#f05a45`, yellow (gold) `#ffcf3a`, magenta (pink) `#ef6aa8`, lilac, mint, orange, lime, kraft, plus curtain, sky, grass, wood, gold | Names kept stable; values are the stage palette. Never use directly in components when a semantic token exists. |
| `--c-*` | Semantic: `--c-bg`, `--c-check`, `--c-surface(-2/-3)`, `--c-text(-muted)`, `--c-line`, `--c-rim`, `--c-rim-edge`, `--c-drop`, `--c-shade`, `--c-link`, `--c-focus`, `--c-signal`, `--c-concept/method/trap/hack/insight`, success/warning/error (+ `-text` variants for text use) | Switch per theme. Day is the default. |
| `--sc-*` | Scene colours: sky, glow, chip flats, LEDs, labels, planks, seams | Used by `NG.scene()`; switch per theme. |
| `--sec-*` / `--on-*` | One paper colour per module section, plus the readable text colour on it | Only cobalt takes white text; the rest take ink. |
| `--bus-*` | Address (yellow), data (cobalt), control (magenta) | Keep for every bus diagram in modules 1, 7, 8. |
| `--sp-1..8` | Spacing 0.25 to 4.5rem | |
| `--bw-1/2/3` | Ink line weights 1.5 / 2.5 / 3px | Inner rules / components / sheets. |
| `--r-*` | `xs` 6, `btn` pill, `card` 16, `sheet` 24, `pill` | Smooth, scissor-cut corners. Buttons are always pills. |
| `--sh-cut-sm/cut/cut-lift`, `--rim` | Die-cut rim + soft drop | For anything standing on the backdrop. |
| `--sh-1/2/3` | Card-thickness edge | For anything inside a sheet. |
| `--cut-text`, `--cut-text-sm` | Paper-cut lettering via `text-shadow` | Titles and big scores only. |
| `--z-*` | raised, sticky, header, menu, overlay, caption, toast | |
| `--f-*`, `--fs-*`, `--lh-*`, `--measure` | Display and captions: Arial Rounded MT Bold (fallbacks Varela Round, Nunito, Segoe UI Black). Body and UI: Segoe UI Variable / system sans, 17px. Mono: Cascadia | Smallest text is `--fs-xs` (tags only). |
| `--dur-1..5`, `--ease-*`, `--tempo` | 120ms to 950ms; `--ease-paper` for moves, `--ease-spring` for anything that answers a tap | Storybook animations multiply by `--tempo` (Slow-mo sets 2.5). |

## Naming

- Components are plain classes, BEM-ish: `.block`, `.block__part`, `.block--variant` (e.g. `.trap__wrong`, `.callout--check`).
- State is always `is-*` (`is-open`, `is-live`, `is-grouped`, `is-locked`, `is-done`), set by JS or by hand.
- JS hooks are always `data-*` (`data-stepper`, `data-quiz`, `data-kmap`, `data-flip`...). Never hook JS on a class.
- Effect classes are `fx-*`. Calm motion is the `html.calm` class; every animation must look right with it on.
- Icons: `<i data-icon="name"></i>`. Mascot: `<span data-bit="idle|explaining|pointing|thinking|careful|celebrating|confused"></span>`. No emoji, ever.
- Scenery: `<div data-scene="hero|banner|battle"></div>` (sky, gate props, chip flats, floor), `<div data-curtain="l|r"></div>` (home only), `<span data-logo-word="Text"></span>` (cut-out lettering), `<ul class="menu" data-menu>` with `.menu-btn` items (adds the pointing glove).
- Module pages open with `.stage-banner` (scene + kicker + `.print-title` + Bit) followed by `.module-hero__card` (lede and progress on paper). See `modules/_template.html`.

## Add a module

1. Copy `modules/_template.html` to `modules/m2.html` (ids: `m1 m2 m3 m4 m5 m6a m6b m7 m8`).
2. Set `<body data-module="m2">` and the `data-module-progress` / `data-module-pct` ids in the hero.
3. In `app.js`, set `ready:true` on that entry in `NG.MODULES`. The home trail and header menu unlock it.
4. New modules use the 4-section teacher-led layout (Lesson, Worked examples, Practice, Review; see below and `modules/_template.html`). Older modules keep all ten sections in order with their ids (`concept notes examples pitfalls hacks relations memory insights outbox quiz`); the page list, Previous / Next, progress and print view rely on them. Each section is one page on screen (see Paged modules below).
5. Questions live in `modules/banks/m2.js` as `NG.registerBank('m2',[...])`. The page loads every earlier bank and its own after `app.js`, and the quiz is an empty `<div data-quiz="m2" data-retrieval="m1"></div>`; each round then adds 3 retrieval questions from the earlier banks. Each question is `{id, topic, diff, q, options[4], answer, hint, explain, why[4]}` with `why[answer]` left empty. Options are shuffled, so never write "all of the above". `q` and `options` are inserted as HTML; `why` is inserted as plain text.

## Paged modules

- `initModule` shows one `.section[data-section]` at a time (`.is-offpage` hides the rest, on screen only; print shows every section).
- The address bar holds the page as `#section-id`, so Back, Forward and shared links work. Links to any id inside another page open that page and scroll to the id.
- Previous / Next bars (`.pager`) are generated at the foot of every page. The last page links to the next ready module, or home.
- Page changes run `curtainSwap()`: full-screen drapes close, the page swaps behind them with a small title card, and they open again. Calm motion (or reduced motion) skips it entirely.
- Tables never scroll sideways: `initTable` measures each `.table-wrap` and switches it to stacked cards (`.is-stacked`) when it cannot fit. Truth and state tables first try a compact grid (`.is-tight`); only a non-editable one that still cannot fit becomes cards.
- On phones (600px and below) the relations map becomes tappable topic chips with the same connection panel, code blocks wrap, bit switches sit four to a row, and callouts put their body under the icon so content keeps the full width.

## Diagrams on phones

- An `svg.dg` on a 375px phone renders only about 260px wide, and diagram text is 15 viewBox units. So every diagram with text is drawn on a viewBox **400 wide or less** (labels then render at about 10px). Redraw rather than shrink: stack rows, put the CPU above memory, run buses vertically.
- `capDiagram` (app.js) caps narrow diagrams at about 1.15x their viewBox width on desktop and centres them, so they do not balloon.
- Long module titles shrink to fit beside Bit in the phone stage banner.

## Teacher-led lessons (4-section modules)

A module in `NG.MODULES` with `layout:4` has four pages: **Lesson**, **Worked examples**, **Practice**, **Review** (`NG.SECTIONS4`). Module 6A is the pilot.

**The stage.** A light whiteboard (in both themes: light-scoped tokens, a faint grid, an aluminium frame and a marker tray) fills the stage. Bit stands in front of it, bottom left, overlapping the board's lower edge, with a speech bubble beside his head. On phones the board comes first and Bit, smaller, sits beside the bubble below it. The board shows only labels, numbers, formulas, diagrams, tables and the live circuit. **Every sentence of explanation lives in the bubble.** Controls: Back, Replay step, Say it differently, Next, the arrow keys, a jump list of every step, progress dots, and a Notes view (all bubble text as one printable page).

**Poses.** `explaining` (default for ideas), `pointing` (any step that highlights something on the board), `thinking` (questions, memory hooks, "say it differently"), `careful` (traps, wrong answers), `celebrating` (right answers, goals reached). The mouth animates while the bubble types (2 words every 48ms); a click, Next or the right arrow finishes the sentence first; calm motion shows it at once.

**A lesson is data.** Each file in `modules/lessons/` calls `NG.lesson(id, {order, concepts:[...]})`; parts are sorted by `order`. The section names its lesson with `data-lesson="m6a"` and holds an empty `<div data-lesson-stage>`.

```js
{id:'half-adder', title:'Half adder',
 panels:{ name: '<html>' | {label, html} | {label, lab:{model, in, read, table, steps}, fig:'<svg class="dg" ...>'}
               | {label, calc:'fa2', fixed:true, p:{...}}, size:'wide' },
 rule:[['Sum','S = A ⊕ B'], ...],     // the full rule card, shown with show:['rule'] and in Review
 more:[['Why half','...'], ...],       // leftovers, shown with show:['more']
 alt:['bubble', 'bubble'],             // "Say it differently"
 react:[{when:{A:1,B:1}, say:'... {S} ...', pose}],   // the learner changed an input
 steps:[{kind, label, pose, say, show, hl, set, stage, anim, reveal, tip, ask, react, goal, turnSay}]}
```

- `kind`: hook, idea, see, try, cases, tip, rule, check, more (lessons); walk and turn (worked examples). The kind gives the default pose and the jump-list label.
- `show` lists board pieces and carries forward to later steps until changed. `hl` lights every `[data-hl~=id]` on the board. `set` puts values on the lab's inputs; `anim` plays a lab's settle stages.
- `tip:{tag, note, for}` puts a sticky note on the board (tags: speed, trap, hook, insight, trick, connects) tied to the `data-hl` piece `for`; Bit switches to the tag's pose. At most two stickies show at once. A speed hack always says when it is not safe.
- `ask:{opts, a, why[]}` shows answer buttons on the board; Bit says the `why` line for the option picked. Every wrong option's line says why it is tempting.
- In a worked example, a `walk` step with `reveal:n` and no `say` speaks the generator's plain-words line for row n. A `turn` step shows an editable copy of the generator, and Bit comments on each change.

**Voice rules for every bubble:** a patient teacher talking to a beginner, "you", full sentences; one idea, 1 to 3 sentences, 40 words or fewer; why before how; example before rule; every term and abbreviation explained the first time; one step per case, never "and so on". Check data with `node tools/check_lessons.js mN`: word and sentence counts, panels and highlights that exist, lab signals, answer indexes, viewBox widths, em dashes and emojis. `node tools/coverage.js mN` maps the checklist in `tools/coverage/mN.js` to the steps that teach each item (`outline` lists every step; `md` prints the table for `docs/mN-coverage.md`).

**Generated from the same data:** the jump list, progress dots, the sidebar sub-list of concepts (`NG.lessonSubs`), progress (a concept is done when its last step is reached), the Notes view, and on the Review page (`<div data-lesson-review="m6a" data-show="rules|tips|notes">`) the rule cards, the tip collector (filter chips by tag) and the printable notes.

**Practice** is the battle quiz with `data-mixed` (a "Mixed with earlier modules" round type) and, on 4-section pages, Bit speaking under the arena: hints, then after each answer why the picked option is tempting or right.

## Module 1 widgets (reusable)

- Diagram-linked stepper: give an SVG an `id` and its parts `data-part="name"` (space-separated names allowed), then put `data-target="that-id"` on the `[data-stepper]`. Each step's `data-on="a b"` lights those parts (`is-on`) and dims the rest (`is-dim`).
- `[data-busgame]`: JSON array `{label, what, bus: addr|data|ctrl, from: cpu|mem|io, to, why}`. `what` is a sentence fragment ending in a full stop; the game writes "It is " in front of it.
- `[data-rank]` with `data-top` / `data-bottom` labels and an `<ol>` written in the correct order; the script shuffles it. Drag by the grip or use the arrow buttons; checking marks each item with a tick or cross, not colour alone.
- `[data-addrcalc]`: no content needed. Shows address lines to locations, hex range, capacity and bytes.

## Add a component

1. Add CSS in the matching numbered section of style.css using existing tokens only. Add a `.calm` override if it animates, and a print rule if it hides content.
2. If it needs behaviour, add an `initX(el)` in app.js guarded by `if(el._ng)return;el._ng=1;` and call it from `NG.hydrate`, so it also works on content added later.
3. Make it keyboard-usable (real `<button>`s, `aria-pressed`/`aria-expanded`), and check contrast in both themes.
4. Add a demo with every state to `styleguide.html`.
