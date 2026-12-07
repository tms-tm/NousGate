# NousGate Java backend: plan (for approval)

Working title: `G00_T1_NousGate` (rename when you have the group number). Track 1, SDG 4. Deadline 10 December 2026, 11:00 pm.

This plan follows `docs/FOP-BACKEND-BRIEF.md` and the decisions settled on 7 December 2026 (Q1 to Q31). No Java, hook or CSS is written until you approve it.

**Environment checked:** JDK 17 (Temurin 17.0.21) with `javac`. The AI provider is ILMU (`https://api.ilmu.ai/v1/chat/completions`, model `ilmu-glm-5.3`, OpenAI chat format, Bearer key), the same one EbraMac uses. The reply text is at `choices[0].message.content`.

---

## 1. Frontend inventory

### What the site processes today (all in the browser, no network code at all)

| What | Where | After the backend |
|---|---|---|
| Quiz grading (`ok = k===q.answer`) | `app.js:1135`, in `finish(k)` | **Java grades and records.** The browser keeps its instant feedback; Java's result counts. |
| Item button: show `q.hint` | `app.js:1129` | **Java**: uses a hint scroll from the inventory (when logged in). |
| Flee button: reveal, reset streak | `app.js:1131`, `finish(-1)` | **Java**: a Flee charm keeps the streak (when logged in). |
| Streak, score, best %, missed list | `app.js:1150`, `result()` at `app.js:1158` | **Java** keeps attempts, mistakes, streak, coins and XP. The browser keeps its own best % for display. |
| Lesson progress (concept done at last step) | `lesson.js:195` | **Java** records completions and pays coins and XP (first time only). |
| Stored data: one browser storage key `nousgate:v1` (theme, calm, done, quiz, last, scenes, lessonPos) | `app.js:14-23` | Stays for display. Everything that earns or spends lives in Java's `.txt` files. |
| Lab circuit calculations, lesson stepping, worked-example generators, theme and calm toggles | `labs.js`, `lesson.js`, `app.js` | **Stay in the browser** (on-screen animation, not stored data). The report explains why. If time is left after M6, port one lab model to Java. |

### Settled rules

- Question banks (with answers) stay in the browser, so the quiz code barely changes. Java is the authority for records and rewards.
- Logged out, the site behaves exactly as it does now. Nothing breaks if the Java server is not running.
- Review (retrieval) questions from modules 1 to 5 are "not tracked": Java replies `{"tracked":false}` and gives no reward or record.

---

## 2. Features, roles and menus

### Student (website and Scanner menu)

| Feature | Website | Scanner menu |
|---|---|---|
| Register, log in, log out | `game.html` | yes |
| Quiz with rewards (6A, 6B) | existing quiz + hook | yes (text quiz: pick module, topic, size) |
| Explain my mistake (AI, free for everyone) | "Explain this" button after a wrong answer; reply in Bit's bubble | in Mistakes review |
| Mistakes review | (shown in quiz as today) | yes: list of questions whose latest attempt was wrong |
| Lesson completion rewards | lesson hook | shows lesson progress (lessons are web only) |
| Shop, inventory | `game.html` | yes |
| Profile (level, title, XP, coins, lessons done) | `game.html` | yes |
| Leaderboard (top 10, nicknames only) | `game.html` | yes |
| Ask Bit (AI tutor chat, needs the Bit tutor item) | `game.html` | yes |

### Admin / Lecturer (Scanner menu only)

Manage questions (list, add, edit, delete), manage shop items (price, stock limit, minimum level), grant coins for demos, view class results, export reports (`class_results_report.txt`, `leaderboard_report.txt`), reset the leaderboard.

### Game layer (all numbers in `game_rules.txt` and `shop_items.txt`)

**Rewards for a first correct answer:** Easy 1 coin and 5 XP, Medium 2 coins and 10 XP, Hard and Trap 3 coins and 15 XP. Streak of 3 or more: +1 coin. Repeat correct answer: 0 coins, 2 XP. Wrong or fled: 0.
**Lessons:** each lesson concept finished for the first time: 2 coins and 5 XP. Worked examples do not count. There are 47 lesson concepts (24 in 6A, 23 in 6B).
**Starting balance:** 10 coins (one hint scroll and one Flee charm). The tutor is earned.

| Item | Class | Price | Requirement | Stock limit | Effect |
|---|---|---|---|---|---|
| Hint scroll | `HintItem` (consumable) | 3 | none | 10 held | Item button: shows the hint; with upgrades also removes wrong options |
| Hint upgrade level 2 | `HintUpgradeItem` | 10 | level 3 | 1 | hint scroll also removes 1 wrong option |
| Hint upgrade level 3 | `HintUpgradeItem` | 20 | level 5 | 1 | hint scroll removes 2 wrong options |
| Flee charm | `FleeItem` (consumable) | 4 | none | 5 held | Flee keeps your streak |
| Boost | `BoostItem` (consumable) | 6 | level 2 | 3 held | double coins for your next 10 answers |
| Bit tutor | `TutorItem` (permanent) | 15 | 10 lesson concepts done | 1 | unlocks Ask Bit |

`TutorItem` overrides `checkCanBuy()` to check lessons; the others check level. Buying too early throws `ItemLockedException` ("Finish 4 more lesson concepts to unlock Bit.") or `LevelTooLowException`.

**Levels 1 to 10** (thresholds and titles in `game_rules.txt`, original names):

| Level | XP | Title | Perk |
|---|---|---|---|
| 1 | 0 | Loose Wire | none |
| 2 | 30 | Pull-up Resistor | Boost appears in the shop |
| 3 | 70 | Gate Keeper | Hint upgrade level 2 appears |
| 4 | 120 | Truth Teller | 1 free hint scroll on reaching it |
| 5 | 180 | Mux Wrangler | Hint upgrade level 3 appears |
| 6 | 250 | Carry Chaser | 10% off every shop price |
| 7 | 330 | Edge Rider | 1 free Flee charm on reaching it |
| 8 | 420 | Latch Smith | 15% off every shop price |
| 9 | 520 | Clock Master | 2 free hint scrolls on reaching it |
| 10 | 650 | Flip-Flop Sage | 20% off; level is capped here (extra XP is kept, no crash) |

**Leaderboard:** top 10 by XP; ties go to the nickname A to Z (level follows XP, so equal XP always means equal level). Selection sort written by hand over a copy of the `Student[]` array. Seed 6 fake classmates plus the demo student.

**Demo account:** username `demo`, PIN `1234`, nickname `CircuitCat`, 20 coins, 10 lesson concepts already done, so Bit can be bought live in the video. Admin: username `admin`, PIN `0000`.

---

## 3. Classes (48) and inheritance

**As built (M6):** the class list grew from the 39 planned to 48 (new: `Menus`, `InvalidInputException`, `ApiException`, `AiReply`, `AiLog`, `GameException`, `SelfTest`; `MistakeReview` became `QuizService.mistakes`). The accurate class table, with each class's purpose, is in `docs/REPORT-NOTES.md` section 2, and the diagram in `docs/UML.md`.

**Inheritance and polymorphism:** `ShopItem` with 5 subclasses (each overrides `use()`, `describe()` and `typeCode()`; `HintUpgradeItem` and `TutorItem` override `isConsumable()`; `TutorItem` also overrides `checkCanBuy()`), looped through as `ShopItem[]` in the shop. `User` with `Student` and `Admin` (each overrides `showMenu()`), kept in one `User[]` in `UserManager`. The five shop exceptions extend `GameException`.

**Threads:** the web server runs on its own thread, and the Scanner menu on the main thread. Every public method that changes data in a service class is `synchronized`, so the two cannot clash. One keyword, easy to explain.

---

## 4. Data files (`backend/data/`, `|`-separated; no in-scope question contains `|`)

| File | Line format | Example |
|---|---|---|
| `users.txt` | `role\|username\|pin\|nickname\|coins\|xp\|hintLevel\|boostLeft\|streak` | `S\|demo\|1234\|CircuitCat\|20\|40\|1\|0\|0` |
| `questions.txt` | `id\|module\|topic\|diff\|answer\|question\|opt1\|opt2\|opt3\|opt4\|hint\|explain\|why1\|why2\|why3\|why4` | `m6bq2\|m6b\|Clock and triggering\|Easy\|0\|Which of these is level-triggered?\|Gated D latch\|...` |
| `lessons.txt` | `module\|conceptId\|title` | `m6a\|half-adder\|Half adder` |
| `lesson_progress.txt` | `username\|module\|conceptId\|date` | `demo\|m6a\|half-adder\|2026-12-08` |
| `attempts.txt` | `time\|username\|questionId\|pick\|correct\|fled\|hint\|coins\|xp` | `2026-12-08T10:15\|demo\|m6aq3\|2\|true\|false\|false\|2\|10` |
| `shop_items.txt` | `type\|id\|name\|price\|minLevel\|stockLimit\|description` | `TUTOR\|tutor\|Bit tutor\|15\|1\|1\|Ask Bit anything about 6A and 6B.` |
| `inventory.txt` | `username\|itemId\|quantity` | `demo\|hint\|1` |
| `game_rules.txt` | `KEY=value` | `REWARD_MEDIUM=2,10` / `LEVEL_6=250;Carry Chaser;DISCOUNT 10;10% off every shop price` (the lessons Bit needs are the `value` field of the TUTOR line in `shop_items.txt`) |
| `transactions.txt` | `time\|username\|itemId\|price\|coinsAfter` | `2026-12-08T10:20\|demo\|tutor\|15\|5` |
| `ai_log.txt` | `time\|feature\|ref\|reply` (reply on one line) | `2026-12-08T10:30\|EXPLAIN\|m6aq3\|You picked...` |
| `reports/leaderboard_report.txt`, `reports/class_results_report.txt` | plain text report | header, date, ranked rows |
| `config.txt` (gitignored) | `KEY=value` | `API_KEY=`, `API_URL=...`, `MODEL=ilmu-glm-5.3`, `PORT=8081`, `SITE_DIR=..` |

`questions.txt` and `lessons.txt` are produced once by a small Node script `backend/tools/export_banks.js` from `modules/banks/m6a.js`, `m6b.js` and the lesson files. The originals are not edited. HTML tags inside question text are kept (the browser shows them; the Scanner menu strips `<...>` with a String loop).

**Restart:** every file is read on start; every change is written at once (append for logs and attempts, rewrite for users and inventory). Sessions live in memory, so a restart asks you to log in again.

---

## 5. Custom exceptions

| Exception | Thrown when | Caught in |
|---|---|---|
| `InsufficientCoinsException` | price is more than the balance | `Shop.buy` callers: menu, `ApiHandler` |
| `ItemLimitReachedException` | already holding the stock limit | same |
| `ItemNotOwnedException` | using a hint scroll, Flee charm or Boost you do not have; Ask Bit without the tutor | menu, `ApiHandler` |
| `LevelTooLowException` | buying below the item's minimum level | same |
| `ItemLockedException` | buying Bit with fewer than 10 lesson concepts done | same |
| `InvalidNicknameException` | registering a bad or taken nickname | menu, `ApiHandler` |
| `LoginFailedException` | wrong username or PIN | menu, `ApiHandler` |
| `QuestionNotFoundException` | Admin edits or deletes an unknown id | Admin menu |
| `AIServiceException` | any AI failure | `MistakeExplainer`, `TutorChat` (show the fallback) |

Invalid number input is handled by `InputReader` (re-asks), so the menu never crashes.

---

## 6. AI features

All requests go through `AIHelper.ask(String prompt)`. It throws `AIServiceException` when the key is empty, the network fails, the call times out (5 s connect, 20 s read), the status is not 200, or the reply is empty or cut off. No error message ever includes the key (only the error's type is kept), and the error body is never read. Every reply shown is logged with time, feature and reference. Usernames, nicknames and PINs are never put in a prompt.

**Feature 1: Explain my mistake (free, mandatory feature).** Java grades the answer, then sends: the question (tags stripped), the four options, the student's choice, the correct option, the stored `explain` and `why[choice]`. It asks for plain text of 80 words or fewer, no markdown, explaining why the choice is wrong and how to avoid it next time.
- Fallback: `why[choice]` + `explain`, labelled "Bit's notes (the AI tutor is offline)".
- Log: `EXPLAIN|<questionId>`.
- Example input: m6bq2, picked "Positive-edge D flip-flop". Example output (to be filled with a real reply in REPORT-NOTES).

**Feature 2: Ask Bit (tutor chat, needs the Bit tutor item).** The student picks one of the 22 topics and types one question.
- Java rejects an empty question or one over 300 characters, and escapes `"`, `\` and newlines.
- Java attaches the stored `explain` of up to 3 questions in that topic as notes.
- The prompt says: answer only from these notes and general 6A/6B knowledge; if the question is not about combinational or sequential circuits, reply exactly `OFF_TOPIC`; plain text, 80 words or fewer, no markdown. Java swaps `OFF_TOPIC` for a fixed friendly refusal.
- No chat history.
- Fallback: "Bit is offline right now. Here are Bit's notes on <topic>:" + the stored notes.
- Log: `TUTOR|<topic>`.
- The reply is labelled "AI answer: check it against your notes."

**Demo:** one live reply for each feature, then blank `API_KEY` in `config.txt` (or switch off Wi-Fi) and show both fallbacks.

---

## 7. HTTP endpoints and the frontend connection

Java serves the unchanged site from `SITE_DIR` at `http://localhost:8081/`. The API is same-origin, so no CORS. The token travels in an `X-Session` header. JSON is built and read by hand (`Json`).

| Method and path | Body | Reply |
|---|---|---|
| `POST /api/register` | username, pin, nickname | token, nickname |
| `POST /api/login` / `POST /api/logout` | username, pin / none | token, nickname / ok |
| `GET /api/profile` | none | level, title, xp, next level xp, coins, lessons done, tutor owned |
| `POST /api/quiz/answer` | qid, pick (-1 for flee), hint, charm (spend a Flee charm on a flee) | tracked, correct, coins, xp, balance, level, levelUp, title, gift, streak |
| `POST /api/quiz/explain` | qid, pick | text, source (`ai` or `fallback`) |
| `POST /api/items/use` | item (`hint` or `boost`), qid | hint text and options to remove / boost switched on (Flee charms go with the answer, so the page cannot keep a streak without owning one) |
| `GET /api/shop` / `POST /api/shop/buy` | none / item | items with price, state and reason / balance, item |
| `GET /api/inventory` | none | items and quantities |
| `GET /api/leaderboard` | none | top 10 (nickname, level, title, XP), your rank |
| `POST /api/lessons/complete` | module, concept | first, coins, xp, lessons done |
| `GET /api/tutor/topics` / `POST /api/tutor/ask` | none / topic, question | topics / text, source |

### The hooks (to approve; nothing is applied yet)

All network code goes in one **new** file, `backend-hook.js`, at the site root. It defines `NG.quizHook` and `NG.lessonHook`, and does nothing when nobody is logged in or the server is not reachable (for example when a page is opened as a file). The existing files only gain a few calls into it.

**`app.js`, battle quiz (Item, Flee, answer):**

```diff
-      else if(c==='item'){var h=$('.hint',body);...
+      else if(c==='item'){if(NG.quizHook&&NG.quizHook.item(q,body,b,bitSays)){hintUsed=true;return;}
+        var h=$('.hint',body);...                       // unchanged logged-out path
-      else if(c==='flee'){finish(-1);}});
+      else if(c==='flee'){if(NG.quizHook&&NG.quizHook.flee(q,function(keep){finish(-1,keep);}))return;finish(-1);}});
...
-  function finish(k){
+  function finish(k,keepStreak){
...
     results.push({q:q,ok:ok,fled:fled,hint:hintUsed});
+    if(NG.quizHook)NG.quizHook.answered({quiz:id,q:q,pick:k,ok:ok,fled:fled,hint:hintUsed,keep:!!keepStreak},body,bitSays);
                                                         // M4 change: answered() sends keep as "charm"; Java spends the charm
...
-    else{streak=0;...
+    else{if(!keepStreak)streak=0;...
```

`quizHook.item` returns `true` only when logged in (and not on a retrieval question from an earlier module). It then asks Java to use a hint scroll and shows the hint, the scrolls left, and crosses out the options Java names. With no scroll, it shows Java's message and an "Open the shop" link. `quizHook.flee` asks "Use a Flee charm to keep your streak?" when you hold one. `quizHook.answered` posts the answer. It shows the coins and XP earned as a small gold line and a level-up burst if there is one. After a wrong (not fled) answer, it adds an "Explain this" button under the explanation, whose reply appears in Bit's bubble.

**`lesson.js:195`, lesson completion:**

```diff
     if(f.si===c.steps.length-1&&mod){store.done[mod+':'+key+'/'+c.id]=true;
+      if(NG.lessonHook&&key==='lesson')NG.lessonHook(mod,c.id);
```

**`modules/m6a.html`, `modules/m6b.html`:** one line after `lesson.js`: `<script src="../backend-hook.js"></script>`.

**`app.js` header menu:** one more button in the module-map footer, next to Home: `Play` (shop, profile, leaderboard, Ask Bit), linking to `game.html`. Plus the same link as a third pill on the home page stage menu.

### New additive pages

`game.html`, `game.css` and `game.js` (no game rules in them: they only call endpoints and show the results). Design in section 12.

---

## 8. Folder layout

```
NousGate/                      (the site, served by Java)
  index.html, app.js, ...      (existing, M0 and hook changes only)
  backend-hook.js              (new)
  game.html, game.css, game.js (new)
  backend/
    src/core/  src/quiz/  src/game/  src/web/
    data/      (all .txt files, seeded)
    data/reports/
    tools/export_banks.js
    config.example.txt
    .gitignore                 (config.txt, out/)
    build.bat, run.bat, build.sh, run.sh
    README.md
  docs/
    FOP-BACKEND-BRIEF.md, BACKEND-PLAN.md, REPORT-NOTES.md, UML.md (Mermaid), DEMO-SCRIPT.md
```

`SelfTest` (in `core`, no JUnit) checks grading, rewards, purchases and every exception, level-ups and the cap, the selection sort, and a save-and-reload round trip on temporary copies of the data files.

---

## 9. Requirements checklist

| Requirement | Where |
|---|---|
| Java backend, all logic in Java | `backend/src`; hooks only call endpoints |
| 10+ classes | 48 classes in 4 packages |
| Scanner text menu for every role | `Student.showMenu`, `Admin.showMenu`, `InputReader` |
| Week 1 to 10 topics | variables and types (`Student` fields), operators (rewards, discounts), if/switch (menus), loops (search, sort), methods, arrays (`Question[]`, `ShopItem[]`, `int[]` thresholds), Strings (`Json`, `TextFile` parsing), Scanner, classes and objects, constructors, encapsulation (private fields and getters), static (`TextFile`, `Json`) |
| Plain arrays with counters, own add, delete, grow and sort | `QuestionBank`, `UserManager`, `Shop`, `Inventory`, `Leaderboard` |
| No collections | only `Scanner` from `java.util`; checked with a grep before submission |
| Text files saved and reloaded | section 4; `SelfTest` round trip |
| Reports saved to file | `ReportService` |
| Abstract parent + 2 or more subclasses overriding | `ShopItem` (5 subclasses), `User` (2) |
| Custom exceptions thrown and caught | section 5 |
| Invalid input never crashes | `InputReader`; every endpoint wraps errors into a JSON message |
| AI through `AIHelper.ask`, `HttpURLConnection`, hand JSON, key in `config.txt`, fallback, `ai_log.txt` | section 6 |
| GUI uses the backend | the website through the hooks and `game.html` |
| Mobile | every page checked at 375 px (section 12) |

---

## 10. Milestones (3 days)

| When | Milestone | Hours |
|---|---|---|
| 8 Dec morning | **M0** site shows only 6A and 6B (section 11) | 1 |
| 8 Dec | **M1** core classes, arrays, text files, Scanner menus, users, questions, grading, `ShopItem` hierarchy, export script | 5 |
| 8 Dec evening | **M2** HTTP server serving the site, core endpoints | 2 |
| 9 Dec morning | **M3** `AIHelper`, both AI features, fallbacks, `ai_log.txt` | 2.5 |
| 9 Dec | **M4** game layer: rewards, shop, inventory, levels, leaderboard, lessons, exceptions, menus, endpoints | 4.5 |
| 9 Dec evening | **M5** invalid input everywhere, `SelfTest` | 2 |
| 10 Dec morning | **M6** README, REPORT-NOTES, UML, demo script | 2 |
| 10 Dec | **M7** `backend-hook.js`, the hooks, `game.html` with `/frontend-design`, mobile check (done) | 4 |
| 10 Dec, by 9 pm | record the video; submit by 11 pm | |

After each milestone: compile, run, tell you what to demo.

## 11. M0: the site shows only 6A and 6B

- `app.js` `NG.MODULES`: keep only the 6A and 6B entries. The header menu, home trail, overall progress and Previous/Next all follow.
- `index.html`: rewrite the home text around WIX1003 Chapter 6 (combinational and sequential circuits) in two stages, instead of "Nine stages"; fix the empty-trail line that names Module 1.
- Delete `modules/m1.html` to `m5.html`, `m7.html`, `m8.html`, `banks/m7.js`, `banks/m8.js` (git keeps them). Keep `banks/m1.js` to `m5.js` for the review questions.
- Reword the 14 cross-module mentions so the idea stays and the number goes: `modules/m6a.html` relations map (6 lines), `modules/m6b.html` (4 lines), `lessons/m6a-3.js:166`, `m6a-5.js:320` and `:357`, `m6b-2.js:126`, `m6b-7.js:59` and `:219`. For example "from Module 2" becomes nothing, "(Module 4)" becomes "(K-maps)", "(Module 1)" becomes "(memory)". `node tools/check_lessons.js m6a` and `m6b` must still pass.
- Review question wording stays ("earlier modules", the Retrieval tag, "Mixed with earlier modules").
- Leave the unused widget code in `app.js` and the developer docs (`DESIGN.md`, templates) as they are.
- Check every page at 375 px wide after the change.

## Risks and cut order

| Risk | Plan |
|---|---|
| Hand-built JSON breaks on quotes or newlines | one `Json.escape`, used everywhere; `SelfTest` covers it |
| ILMU slow or cut off | 20 s read timeout, `max_tokens` 1200 (the model may think first), cut-off replies count as failures, fallback on any failure |
| Page opened as a file, not through Java | hooks do nothing; the README says to open `http://localhost:8081/` |
| Port 8081 in use | `PORT` in `config.txt` |
| Two threads touching arrays | `synchronized` service methods |
| A marker reads "all processing" literally | the report explains what stays in the browser; port one lab model if time is left |
| Fake lesson completions from the browser | accepted and stated in the report |

Cut first, if time runs short: M7 visual polish; the level perk rewards (keep titles); `HintUpgradeItem` level 3; M7 as a whole (the Java menus and endpoints still show the game layer); Ask Bit (Explain my mistake stays). Never cut the mandatory requirements.

---

## 12. Design plan for `game.html` (`/frontend-design`)

**Brief direction (fixed):** the existing paper theatre turned circuit lab (DESIGN.md), Bit as the main character, no new characters, no emoji, inline SVG only, original names, calm motion and reduced motion respected. The new page must feel like one more room of the same theatre, not a separate app.

**Subject, audience, job:** first-year students revising WIX1003 Chapter 6 on a phone or laptop. The page's job is to show what your studying earned and let you spend it in one tap.

### Tokens (no new values; reused from `style.css`)

| Name | Value | Role here |
|---|---|---|
| Ink | `#1b1d3a` | outlines, text on paper |
| Gold | `#ffcf3a` | coins, price tags, level-up burst |
| Cobalt | `#3f5fe6` | your own leaderboard row (buttons keep the site's yellow primary) |
| Cyan | `#4fb3f2` | LEDs on the XP meter, glowing traces |
| Tomato | `#f05a45` | "not enough coins" shake, locked reasons |
| Magenta | `#ef6aa8` | the Bit tutor card (the one special item) |

Type: the existing pair only. Arial Rounded MT Bold (display: page title, prices, the big coin count) and Segoe UI Variable / system sans (body, 17 px). Prices and coin counts use tabular figures. No mono labels, no all-caps eyebrows. The existing ATTACK/ITEM/FLEE caps stay, because they are the quiz's own vocabulary.

### Layout

One page, four paper index tabs (the existing `.tabs` component): **Shop**, **Profile**, **Leaderboard**, **Ask Bit**. The hash (`#shop`) keeps the tab, as module pages do. Logged out, a login card replaces the tabs.

```
DESKTOP                                         PHONE (375 px)
+--------------------------------------------+  +-------------------+
| velvet header (existing)                   |  | header (compact)  |
| stage banner: Bit behind a paper counter,  |  | banner: Bit small |
| bubble "What can I get you?"   coins: 23   |  | coins: 23         |
+--------------------------------------------+  +-------------------+
| [Shop] [Profile] [Leaderboard] [Ask Bit]   |  | [Shop][Profile]   |
+--------------------------------------------+  | [Board][Ask Bit]  |
| SHOP: two wooden shelves (planks from the  |  +-------------------+
| footer recipe); items stand ON them as     |  | shelf 1           |
| die-cut chip cards, a price tag hanging on |  |  [Hint scroll]    |
| a string. Bit tutor sits alone on the top  |  |  [Flee charm]     |
| shelf, bigger, magenta.                    |  | shelf 2           |
|  ===[Bit tutor  15]=====================   |  |  ...one per row   |
|  ===[Hint 3]==[Flee 4]==[Boost 6]==[Up]=   |  +-------------------+
+--------------------------------------------+
```

- **Shop (the one bold element).** A parts counter: items are chip-shaped paper flats (the existing chip-flat scene shapes) standing on planks, not a uniform card grid. Each has a gold price tag on a string, the effect in one plain sentence, and one button: "Buy for 3 coins". States: can buy; locked, with the reason in tomato text and a lock icon ("Reach level 3" / "Finish 4 more lesson concepts"); you hold the maximum ("You have 10, the most you can hold"); owned (Bit tutor: "Yours. Open Ask Bit"). Tapping Buy opens a storybook confirm: Bit's bubble asks "Buy a hint scroll for 3 coins?" with "Buy for 3 coins" and "Not now". Too few coins: the coin counter shakes once and Bit says how many more you need. After buying, the coin counter counts down. That is the only buy animation: the card itself stays still.
- **Profile.** A paper ID card: nickname in cut lettering, level number on a gold seal, title, and the XP meter as a row of 10 cyan LEDs per level (filled LEDs show progress to the next level), then lessons done ("10 of 47 lesson concepts") and the inventory as small chips with counts. A level-up shows the existing `caption()` burst ("LEVEL UP!") and the new title.
- **Leaderboard.** The theatre's backstage callboard, made from the existing wooden plank recipe (not cork, which is a material the site does not use): the top 3 stand on paper podium blocks (2, 1, 3), places 4 to 10 are pinned cards in a single column, and your own card is cobalt with "You" beside it. If you are not in the top 10, your card is pinned at the bottom with your rank. Nicknames only.
- **Ask Bit.** The lesson whiteboard stage reused: topic picker and the question box on the board, Bit in front with the reply in his speech bubble (the same typing effect as lessons). Without the tutor: Bit says what it costs and how many lesson concepts are left, with a button to the shop. Under every reply: "AI answer: check it against your notes." Fallback replies say "Bit is offline right now" and show the notes.
- **Quiz additions (from `backend-hook.js`, styled in `game.css`):** a small gold "+2 coins, +10 XP" line after a correct answer; the Item button spends a hint scroll and says how many are left; the Flee button asks whether to spend a Flee charm; an "Explain this" button under a wrong answer.

### Alignment and copy

Left-aligned text everywhere except prices and podium numbers. Buttons say exactly what happens: "Buy for 3 coins", "Log in", "Ask Bit", "Explain this". Errors say what is wrong and how to fix it: "That PIN does not match. Check it and try again." Empty states invite action: "No one is on the board yet. Answer a question to be first."

### Mobile (375 px and up)

The tabs wrap 2 by 2. The shelves become one item per row, and the banner shortens with Bit beside his bubble (as the lesson stage does on phones). Tap targets are at least 44 px, and inputs are 16 px or more, so phones do not zoom in. The leaderboard podium shrinks to three narrow blocks above the single column. Nothing scrolls sideways. Each page is checked in the browser at 375, 768 and 1280 px in both themes.

### Review against the brief (what changed and why)

- First idea: a grid of identical item cards with shadows. That is the generic shop kit, so it was replaced by items standing on planks, which reuses the stage's own floor recipe and reads as a counter.
- First idea: a gradient XP bar. That is a default, so it was replaced by cyan LEDs, the lab's own signal language.
- First idea: a separate login page. It was dropped: one less file, and the login card sits where the tabs will be.
- Second review (`/frontend-design` self-critique): the boldness is spent once, on the shop counter. The profile, callboard and Ask Bit stay quiet and reuse existing parts. A cork notice board was swapped for the theatre callboard made from the site's own planks, and a second buy animation (a card spring) was removed so the coin count-down is the single moment.
- Motion budget: one moment per user action (coin count, level-up burst, "not enough coins" shake). No entrance animations on load, no hover effects beyond the existing button lift. Calm motion turns all of it off.
- Kept on purpose: the existing type pair and palette (the brief asks for consistency), the existing `caption()` bursts, the `.tabs` component and the lesson whiteboard, so Ask Bit feels like a lesson.
