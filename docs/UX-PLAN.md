# NousGate UX plan: the site as a small RPG

Settled with the team in four rounds of questions (Q1 to Q34). Nothing here is built yet; this is the plan to approve.

**Subject, audience, job.** First-year students revising WIX1003 Chapter 6, and judges clicking through a 5 to 7 minute demo. Every screen does one job, says what it is in one line, and can be driven with arrow keys, Enter and Esc as well as mouse and touch.

**What changes.** Today: a home page with a trail, stats and a Style guide button, and one crammed Play page. After: a title screen with two buttons, a backstage corridor of doors, and one small screen behind each door. Lesson and quiz internals stay as they are.

## 1. Tokens

No new colours or fonts. One new texture.

| Name | Value | Role |
|---|---|---|
| Ink | `#1b1d3a` | outlines, text on paper |
| Stage navy | `#1f2463` (`--sc-wood`) | the corridor floor, the notice board |
| Gold | `#ffcf3a` | coins, the primary button, the level seal |
| Cyan | `#4fb3f2` | the Profile tab, signal lights |
| Magenta | `#ef6aa8` | the Bit tab, Bit tutor |
| Mint | `#4cc98a` | the Gear tab, "done" seals |

- **Menu paper (new texture).** The panel behind every menu screen is paper (`--c-surface`) tiled with tiny gate symbols (AND, OR, NOT, a flip-flop box) at 7% ink, drawn as one inline SVG data URI. It is our own motif, not the reference's.
- **Type.** The existing pair only. Display (Arial Rounded MT Bold) for screen names, tab labels, door signs, prices and every number. Body (Segoe UI Variable / system sans) for the dialogue box and descriptions. Numbers use tabular figures. Stats read "icon, label, × number"; bars read "icon, label, fraction". Sentence case everywhere: no all-caps labels. The quiz's ATTACK / ITEM / FLEE keep their caps because they are the battle's own vocabulary.
- **Alignment.** Text left-aligned. Numbers right-aligned in stat lists. The only centred things are door signs and the title logo.

## 2. The shared shell (on every game screen)

```
+------------------------------------------------------------+
| [logo]                              [Lv 3][coin x 23][Menu]|  <- HUD chip, top right
|                                                            |
|                  ( this screen's one job )                 |
|                                                            |
| +--------------------------------------------------------+ |
| | [Bit]  The shop. Bit sells hint scrolls and charms     | |  <- dialogue box
| |  face  here.                                       v   | |
| +--------------------------------------------------------+ |
+------------------------------------------------------------+
```

- **HUD chip** (Q12, Q27): a gold level seal, coins "× 23", and a Menu button. Logged out it is one "Log in" button. Nothing else: detailed stats live only in Profile.
- **Dialogue box** (Q13): pinned to the bottom, Bit's face on the left, one or two short lines about whatever is focused or hovered. Text types out; a click or Enter finishes it; Calm motion makes it instant. On phones it is fixed to the bottom of the screen.
- **Glove cursor**: the existing gliding glove from the home menu, reused for every list and the corridor.
- **Keys**: arrows move, Enter chooses, Esc opens the pause menu (or closes it). Visible focus ring on everything.
- **Moving between screens** (Q20): the existing stage curtain closes before leaving and opens on arrival, with the screen's name on the card. Calm motion skips it.

Borrowed convention: the RPG "text box that narrates the cursor". It lets every screen stay short, because explanations live in one place.

## 3. Screens

### 3.1 Title screen (`index.html`, rewritten)

```
+------------------------------------------------------------+
|                                                            |
|   N O U S G A T E                                          |
|   WIX1003 Chapter 6                         ___            |
|                                            [Bit]           |
|   > Continue          (or "Play")          /   \           |
|     Settings                                               |
|                                                            |
| ========================= stage floor ==================== |
| [Bit] Welcome back, CircuitCat.                            |
+------------------------------------------------------------+
```

- **Job:** start. **Primary action:** Continue (logged in) or Play (logged out).
- **Borrowed:** the game title screen: logo, two commands, nothing else.
- **Settings** (Q26) opens a small menu-paper window over the title: Theme (dark / light), Calm motion, Account (logged in as CircuitCat: Log out, Switch file), About ("WIX1003 Chapter 6 revision by group G__"). Esc closes it.
- **Data:** the session in localStorage, then `GET /api/profile` for the greeting.
- **Not on it:** the header, the stage trail, progress meters, stats, tips, the Style guide (the file stays, linked nowhere).

### 3.2 File select (`login.html`)

```
+------------------------------------------------------------+
|  Choose a file                                             |
|  +----------------------+  +----------------------+        |
|  | > Log in             |  |   New student        |        |
|  |   username [      ]  |  |   (form opens here)  |        |
|  |   PIN      [    ]    |  |                      |        |
|  +----------------------+  +----------------------+        |
|     Play without saving                                    |
| [Bit] Log in to keep your coins. New here? Make a file.    |
+------------------------------------------------------------+
```

- **Job:** pick who you are. **Primary action:** Log in.
- **Borrowed:** the save-file slots. Each option is a paper file card; the focused one lifts.
- "Use the demo account" under the Log in card fills `demo` / `1234` (the documented test account). "Play without saving" goes to the corridor as a guest.
- **Data:** `POST /api/login`, `POST /api/register`.
- **Not on it:** anything about the game layer; Bit explains it on the corridor.

### 3.3 Backstage corridor (`world.html`): the bold element

```
   +-------- Chapter 6 --------+
   |  +-----+         +-----+  |   +-------+   +-------+   +-------+
   |  |  A  |  (Bit)  |  B  |  |   | Arena |   | Shop  |   | Board |
   |  |     |   ?!    |     |  |   |       |   |       |   |       |
   +--+-----+---------+-----+--+   +-------+   +-------+   +-------+
   ================================ stage floor ==================
   [Bit] Two doors. A is combinational circuits, B is sequential.
         Most people start with A, because B builds on it.
```

- **Job:** choose where to go. **Primary action:** Enter the focused door.
- **Borrowed:** the overworld hub: you travel from it, it shows no data.
- **Doors** (Q28): flat paper cut-outs in inline SVG, one prop each: chalk switches on A, a clock on B, crossed sparks over the Arena, a striped awning over the Shop, pinned notes on the Board. A small gold seal on a chapter door when that chapter is fully done. A padlock on the Shop and Board handles for guests.
- **Chapter 6 building** (Q30 to Q32): one wider building, one roof sign, doors A and B with a shared doorstep and a gap between them. When focus or the pointer enters the building, Bit walks to the gap and shows the new `torn` pose (eyes glancing door to door, a hand pointing each way, a sweat drop). On a door, Bit looks at it and the dialogue box says "Door A: Combinational circuits. 11 of 24 concepts done. Press Enter to go in."
- **Moving** (Q33): left and right step through A, B, Arena, Shop, Board. Bit walks along the floor to the focused door (one transform; instant in Calm motion). Continue lands on the door used last and the dialogue offers "Pick up BCD adder at step 27?".
- **Phones:** the same corridor, swiped sideways, one door filling the screen, the dialogue box fixed at the bottom.
- **Data:** chapter progress from the existing `NG.store` (done concepts), the last door and lesson step from `NG.store`; logged-in state from the session.
- **Not on it:** stats, the leaderboard, meters, any text but the door signs.

### 3.4 Chapter pages (`modules/m6a.html`, `m6b.html`, unchanged inside)

Reached through doors A and B, opening where you left off. Their header slims down (Q27): logo (back to the corridor), the HUD chip, Theme, Calm motion. Module map and Overall % go.

### 3.5 Battle arena (`battle.html`)

```
SETUP                                   REWARDS (after the last question)
+-----------------------------------+   +-----------------------------------+
| Chapter   > A Combinational       |   |  Correct      7 / 10              |
|             B Sequential          |   |  Coins      x 14   (counts up)    |
| Topic       All topics        v   |   |  XP         x 70   (counts up)    |
| Questions   5 / 10 / all          |   |  Level 3! Gate Keeper.            |
| In your bag  Hint scroll x 2      |   |  Hint upgrade 2 is now in the shop|
|              Flee charm x 1       |   |                                   |
|   [ Start battle ]                |   |  [ Battle again ]   Back to doors |
+-----------------------------------+   +-----------------------------------+
```

- **Job:** a scored quiz round. **Primary action:** Start battle, then Battle again.
- **Borrowed:** the battle command list (the existing ATTACK / ITEM / FLEE quiz, unchanged) and the results screen where numbers count up one at a time.
- **Bag** (Q17): only shows what you hold; items are used with the existing Item and Flee buttons. Empty bag: "Your bag is empty. The shop sells hint scrolls."
- **Rewards** (Q16): totals are added up from the replies Java already sends for each answer. A level-up shows Java's own message and gift as one line. Guests see their score and "Log in to earn coins."
- **Data:** the existing question banks; `GET /api/inventory`; `POST /api/quiz/answer` (already sent by `backend-hook.js`).
- **Not on it:** the leaderboard, the shop, Ask Bit.

### 3.6 Shop (`shop.html`)

```
+------------------------------------------------------------+
| /\/\/\/\/\/\/\/\ awning /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\ |
|  [Open]        shelf: LED, chip           shelf: coins     |
|  shelf: jar, chip, LED              (Bit, behind counter)  |
|  (15) (3) (4) (6) (10)  <- items on the counter top        |
|============================================================|
| +--------------------------------------------------------+ |
| | Hint scroll                                     coin 3 | |
| | Shows the question's hint.   You have 1.               | |
| +--------------------------------------------------------+ |
+------------------------------------------------------------+
| Buy Hint scroll for 3 coins?             > Yes    No       |
```

- **Job:** spend coins. **Primary action:** Buy the focused item.
- **Borrowed:** the shopkeeper counter. The composition follows a classic counter shop scene (items standing on the counter, the keeper leaning behind it, a dark panel on the counter front naming the pointed item and its price), drawn in NousGate's own paper style: indigo stage-plank counter, tomato and white awning from the Shop door, paper circuit parts on the shelves. Left and right move along the counter; the pointed item lifts with a gold rim. Bit's pose follows what he says (pointing, explaining at "Buy?", celebrating after a purchase, careful when short, thinking at a locked item), so the dialogue box drops his portrait here. Below 900px the items move into the counter front above the plaque.
- **Five rows** (Q14): the two hint upgrades are one row that shows the next level you can buy, or "Fully upgraded".
- **States:** a locked item shows its reason in the details ("Reach level 3"), and the item is dimmed with a lock badge. Short of coins: the coin counter shakes once and Bit says "You need 2 more coins for Boost." After buying, the coins count down; that is the only purchase animation.
- **Data:** `GET /api/shop`, `POST /api/shop/buy`.
- **Not on it:** your inventory (that is Gear), level stats.

### 3.7 Notice board (`board.html`)

```
+------------------------------------------------------------+
|  Notice board                            7 students         |
|        [ 1 NandNinja 260 ]                                 |
|  [ 2 LatchLord 175 ]   [ 3 MuxMaven 110 ]                  |
|  4  KarnaughKid   75 XP                                    |
|  5  CircuitCat    70 XP   (you)   <- cobalt slip           |
|  6  ParityPal     35 XP                                    |
|  7  ClockCrab     15 XP                                    |
| [Bit] You are 5th. Two more right answers passes Karnaugh. |
+------------------------------------------------------------+
```

- **Job:** see where you stand. **Primary action:** none needed; the glove moves through the slips and Bit reads each one.
- **Borrowed:** a town notice board: pinned paper slips on the stage-navy planks, a podium for the top 3.
- **Your slip** is cobalt; outside the top 10 it is pinned at the bottom with your rank. Nicknames only. One board, ranked by XP (Q15; the chapter switch is cut).
- **Data:** `GET /api/leaderboard`, `GET /api/profile`.

### 3.8 Pause menu (`menu.html`, opened with Menu or Esc)

Three tabs in a strip on top of the menu paper, each in its accent: **Profile** (cyan), **Bit** (magenta), **Gear** (mint). Esc closes the menu and goes back.

**Profile**

```
+-[Profile]-[Bit]-[Gear]--------------------------------------+
| CircuitCat  Lv 3           |  XP to level 4    70 / 120     |
| (Gate Keeper ribbon)       |  [o o o o o . . . . .]         |
|  ( ) Bit tutor             +--------------------------------+
| [C]  ( ) Hint level 2      |  XP                    x 70    |
|      ( ) Boost x 6         |  Coins                 x 23    |
+----------------------------+  Concepts finished  11 / 47    |
|  Combinational   31 / 56   |  Questions answered    x 18    |
|  Sequential       4 / 68   |  Accuracy              72 %    |
|  Streak           3 / 5    |                                |
+----------------------------+--------------------------------+
| [Bit] Combinational mastery: questions you have answered    |
|       right at least once, out of 56.                       |
+-------------------------------------------------------------+
```

- **Job:** see how you are doing. **Primary action:** none; the glove moves through every element and Bit describes it.
- **Portrait** (Q21): a big initial on a coloured disc (colour picked from the nickname) with the title ribbon under it.
- **Bubbles** (Q8): what you own permanently or have active (Bit tutor, Hint level, Boost answers left). An empty bubble with a dashed edge hints at what is still to buy.
- **Bars:** Combinational and Sequential mastery (distinct questions right / questions in that chapter) and Streak (current / best).
- **Data:** `GET /api/profile` with the new fields in section 4. Study time is left out: Java does not track it, and a made-up number would be dishonest.

**Bit:** the existing Ask Bit whiteboard (topic, a 300-character question, Bit's reply with "AI answer: check it against your notes."). Locked until the Bit tutor is bought: Bit says what it costs and how many lesson concepts are left, with a button to the shop. Offline AI: "Bit is offline right now. Here are Bit's notes on Latches."

**Gear:** the same list-and-details layout as the shop, at most five rows of what you hold, each with "× number" and where it is used ("Use it in a battle with the Item button.").

- **Borrowed:** the pause menu: few tabs, one idea per tab, the text box narrating the cursor.
- **Not in it:** Stickers and Notebook (cut, Q2).

## 4. Java additions (small, rules stay in Java)

| Change | Where | Why |
|---|---|---|
| `GET /api/profile` gains `answered`, `correct`, `m6aRight`, `m6aTotal`, `m6bRight`, `m6bTotal`, `bestStreak` | `ApiHandler.profile`, counting the attempts `QuizService` already keeps | Profile bars and stat list |
| `Student.bestStreak`, raised whenever the streak passes it | `Student` | the Streak bar |
| `users.txt` gains a 10th field, `bestStreak`; an old 9-field line reads it as the current streak | `Student.toFileLine`, `UserManager` | saves the best streak |
| Two SelfTest checks: mastery counts, and best streak saved and reloaded | `SelfTest` | proof for the report |

`docs/REPORT-NOTES.md` gets the new fields and the new file format line.

## 5. Changes to existing frontend files (exact diffs shown for OK before applying)

1. **`app.js` header and footer:** the header becomes logo, `<span data-hud></span>`, Theme, Calm motion. Module map and Overall % go. The footer loses the Style guide link and the Play link.
2. **`app.js` `bit()`:** one new pose branch, `torn`, plus `'torn'` in `POSES`. Coordinates will be tuned by eye and the final diff shown before applying:
   ```diff
   +  }else if(pose==='torn'){
   +    /* two doors, one Bit: eyes glance between them (CSS), a hand points each way, a sweat drop */
   +    eyes='<g class="bit-eyes">'+px(52,72,8,14)+px(80,72,8,14)+'</g>';
   +    mouth=line('M60 100q3-3 6 0t6 0 6 0 6 0',3.2);
   +    arms=arm('M30 94q-16-4-26-16')+glove(2,74)+arm('M110 94q16-4 26-16')+glove(138,74);
   +    extra='<path d="M118 52q-7 9 0 13q7-4 0-13z" fill="#9fd8ff"'+sw(2.5)+'/>';
   ```
3. **`app.js` quiz `result()`:** one line so the arena can show its rewards screen:
   ```diff
   +    if(NG.quizHook&&NG.quizHook.finished)NG.quizHook.finished(results,body);
   ```
4. **`lesson.js`:** one line saving the concept name and step, so Continue can say "Pick up BCD adder at step 27?":
   ```diff
   +    store.lessonAt=store.lessonAt||{};store.lessonAt[id]={title:c.title,step:f.si+1};
   ```
5. **`index.html`:** replaced by the title screen.
6. **Removed** (Q22): `game.html`, `game.css`, `game.js`. The quiz styles move into the new `rpg.css`, which `backend-hook.js` injects instead of `game.css`.

New files: `rpg.css` (shell, menu paper, every screen), `rpg.js` (shell: HUD, dialogue box, glove lists, keys, curtain, and each screen's code, chosen by `body[data-screen]`), `world.html`, `login.html`, `battle.html`, `shop.html`, `board.html`, `menu.html`.

## 6. Review against the brief (what changed and why)

- **Home.** The first draft was five buttons on the home page. The team found that crowded, so the title screen has two commands and the places moved to doors (Q23 to Q25).
- **Corridor.** The first idea was a parallax scrolling scene with layered hills. That is the stock "game landing page", so it became one flat stage floor whose only motion is Bit walking to the focused door.
- **Menu panel.** The reference's pink tiled panel was the obvious copy. It became our own menu paper with gate symbols, in the existing palette, with tabs in the existing accents.
- **Profile.** The first instinct was a radar chart of skills. It became the reference's plainer and more readable "icon, label, fraction" bars and "× number" list.
- **HUD.** The first idea had XP and streak meters in the corner. It became level and coins only; everything else waits in Profile.
- **Learn.** The planned chapter-select screen was cut, because the Chapter 6 building is that choice, made in the world (Q23, Q30).
- **Motion budget:** the curtain between screens, Bit walking on the corridor, the torn glance, numbers counting up on the rewards screen and in the shop, and the coin shake. Each answers a student's action. Calm motion turns all of it off.
- **The one bold thing** is the corridor plus the menu paper. Everything else is plain paper, ink and one accent per tab.

## 7. Build order and review gates

1. Java additions (section 4) with SelfTest.
2. Shared shell: HUD, dialogue box, glove lists, keys, curtain, menu paper.
3. Title screen with Settings, file select, corridor with the Chapter 6 building and the `torn` pose.
4. Pause menu with Profile.
5. **Stop for your review** (screenshots at 375 px and desktop, both themes).
6. Shop, Gear, Bit tab, Battle arena with rewards, Notice board; remove the old Play page.
7. Full run-through in the browser, then update `DEMO-SCRIPT.md`, `REPORT-NOTES.md` and `README.md`.

If time runs short, cut in this order: the level-up line on the rewards screen, then the torn glance animation (keep the static pose), then the Gear tab (the shop shows "You have × n").
