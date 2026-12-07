# NousGate: report notes

Material for the project report, under the template's headings. Copy what you need; every class, file and number here matches the code in `backend/`.

Track 1 (Student Learning & Education), SDG 4 (Quality Education).

---

## 1. Introduction

### Overview

NousGate is a revision site for WIX1003 Chapter 6: 6A combinational circuits and 6B sequential circuits. The website teaches each concept step by step with Bit, the mascot, then tests the student in a battle-style quiz. Our Java backend does all the processing behind it: it grades every answer, pays coins and XP, runs a shop of study items, levels the student up, ranks the class on a leaderboard, saves everything to text files, and uses an AI model to explain mistakes and answer questions. The same Java program also offers a full text menu (Scanner) for students and the lecturer.

### Objectives

1. Help first-year students revise combinational and sequential circuits with graded practice and instant explanations.
2. Keep students studying with a game layer: coins, XP, ten levels, a shop of useful items and a class leaderboard.
3. Explain mistakes in plain words with AI, while Java decides what is right, so the AI never changes an answer.
4. Give the lecturer tools to manage questions and shop items and to export class results.
5. Store all data in plain text files that survive a restart, using only plain arrays (no Java collections).

### Scope and user roles

- **In scope:** 6A (adders, subtractors, adder-subtractor, ripple carry, overflow, BCD adder, MUX, DEMUX, decoder, encoder, priority encoder, comparator, code converters) and 6B (latches, flip-flops, characteristic and excitation tables, master-slave, timing diagrams, registers, counters). 124 questions in 22 topics, 47 lesson concepts.
- **Student:** register, log in, take quizzes, review mistakes, ask Bit to explain a mistake, finish lessons, buy and use items, see profile and leaderboard, Ask Bit (after buying the tutor). Website and text menu.
- **Admin / Lecturer:** manage questions (list, add, edit, delete), manage shop items (price, stock limit, minimum level), grant coins, class results report, leaderboard report, reset the leaderboard. Text menu only.

---

## 2. System design

### Class diagram

See `docs/UML.md` (Mermaid source; paste it into https://mermaid.live to export a PNG).

### Class descriptions (48 classes, 4 packages)

Each package belongs to one member.

**`core` (member 1): users, files, menus**

| Class | Type | Purpose |
|---|---|---|
| `Main` | class | Starts the program: loads the data, starts the web server, runs the welcome menu |
| `App` | class | Holds one of every service, so the text menu and the website share the same rules and data |
| `Config` | class | Reads `config.txt` (`KEY=value` lines) into two arrays; every setting has a default |
| `TextFile` | class (static methods) | Reads a file into a `String[]`, rewrites a file safely (temporary file, then swap), appends one line, splits a line on `\|` |
| `InputReader` | class | Safe Scanner input: `readInt`, `readText`, `readChoice`, `confirm`; asks again on bad input |
| `Menus` | class (static methods) | Shared menu screens: pick a module, a topic, a difficulty; print a question |
| `User` | **abstract** class | Username, PIN, nickname; abstract `roleCode()`, `showMenu()`, `toFileLine()` |
| `Student` | extends `User` | Coins, XP, hint level, boosted answers, streak; the student menu |
| `Admin` | extends `User` | The lecturer menu |
| `UserManager` | class | `User[]` with a counter: register, log in, find, save; website session tokens |
| `SelfTest` | class | Checks every rule without JUnit, on temporary copies of the data |
| `InvalidInputException` | exception | Bad registration data (username, PIN), bad tutor question |
| `InvalidNicknameException` | exception | Nickname not 3 to 12 letters or digits, or already taken |
| `LoginFailedException` | exception | Wrong username or PIN |

**`quiz` (member 2): questions, grading, lessons, reports**

| Class | Type | Purpose |
|---|---|---|
| `Question` | class | One question: id, module, topic, difficulty, text, 4 options, answer, hint, explanation, 4 "why" lines |
| `QuestionBank` | class | `Question[]` with a counter: find, add, delete, next id, filter by module and topic, list topics, shuffle |
| `Attempt` | class | One answer given: time, username, question, pick, correct, fled, hint used, coins, XP |
| `QuizService` | class | Grades an answer, pays the reward, saves the attempt; mistakes review; answer counts |
| `GradeResult` | class | What grading returned: correct, first time, coins, XP, balance, level, level-up, title, gift |
| `LessonService` | class | Lesson concepts and who finished which; pays the first completion |
| `ReportService` | class | Writes `class_results_report.txt` and `leaderboard_report.txt` |
| `QuestionNotFoundException` | exception | Admin edits or deletes an id that does not exist |

**`game` (member 3): shop, items, levels, leaderboard**

| Class | Type | Purpose |
|---|---|---|
| `ShopItem` | **abstract** class | id, name, price, minimum level, stock limit, value, description; abstract `use()`, `describe()`, `typeCode()`; overridable `isConsumable()`, `checkCanBuy()` |
| `HintItem` | extends `ShopItem` | Hint scroll: shows the hint; with upgrades crosses out wrong options |
| `HintUpgradeItem` | extends `ShopItem` | Permanent: raises the hint level so scrolls cross out 1 or 2 options |
| `FleeItem` | extends `ShopItem` | Flee charm: fleeing keeps the streak |
| `BoostItem` | extends `ShopItem` | Double coins for the next 10 answers |
| `TutorItem` | extends `ShopItem` | Bit, the AI tutor: permanent, unlocked by finished lessons instead of level |
| `Shop` | class | `ShopItem[]` with a counter: prices with level discounts, purchase checks, buy, use, transactions log |
| `Inventory` | class | What every student holds: three parallel arrays (owner, item, quantity); level-up gifts |
| `GameRules` | class | Every game number from `game_rules.txt`: rewards, streak bonus, level thresholds, titles, perks, discounts |
| `Leaderboard` | class (static methods) | Selection sort by XP, top 10, rank of a student |
| `GameException` | exception (parent) | Parent of the five shop exceptions below |
| `InsufficientCoinsException` | exception | Price higher than the balance |
| `LevelTooLowException` | exception | Level below the item's minimum |
| `ItemLockedException` | exception | Bit bought with too few finished lessons |
| `ItemLimitReachedException` | exception | Already holding the stock limit, or already owning a permanent item |
| `ItemNotOwnedException` | exception | Using an item you do not have |

**`web` (member 4): website connection and AI**

| Class | Type | Purpose |
|---|---|---|
| `WebServer` | class | `com.sun.net.httpserver.HttpServer`: serves the website files, sends `/api/` to `ApiHandler`, blocks private folders |
| `ApiHandler` | class | One method per endpoint: reads the JSON body, calls the services, answers JSON |
| `ApiException` | exception | An API error with its HTTP status (400, 401, 403, 404, 405, 413) |
| `Json` | class (static methods) | Builds and reads JSON with String methods (`indexOf`, `substring`, `charAt`) |
| `AIHelper` | class | The only class that calls the AI: `String ask(String prompt)` with `HttpURLConnection` |
| `AIServiceException` | exception | No key, no internet, timeout, error status, empty or cut-off reply |
| `AiReply` | class | The text shown and whether it came from the AI or the fallback |
| `AiLog` | class | Appends every reply shown to `ai_log.txt` |
| `MistakeExplainer` | class | AI feature 1: explain my mistake |
| `TutorChat` | class | AI feature 2: Ask Bit, the topic tutor |

### Inheritance and polymorphism

**`ShopItem` and its 5 subclasses.** `ShopItem` is abstract: it holds what every item has (id, name, price, minimum level, stock limit) and declares what each item must decide for itself.

| Method | `HintItem` | `HintUpgradeItem` | `FleeItem` | `BoostItem` | `TutorItem` |
|---|---|---|---|---|---|
| `use(Student)` (abstract) | reports how many options the scroll crosses out | sets the student's hint level | reports the streak it saved | adds 10 boosted answers | opens Ask Bit |
| `describe()` (abstract) | own sentence | own sentence | own sentence | own sentence | own sentence, with lessons needed |
| `typeCode()` (abstract) | `HINT` | `UPGRADE` | `FLEE` | `BOOST` | `TUTOR` |
| `isConsumable()` | inherited (true) | **overridden: false** | inherited | inherited | **overridden: false** |
| `checkCanBuy(level, lessons)` | inherited: minimum level | inherited | inherited | inherited | **overridden: needs 10 finished lessons, ignores level** |

The shop never asks which kind of item it holds. `Shop.buy` calls `item.checkCanBuy(...)` and, for permanent items, `item.use(student)`; the admin's shop list calls `items[i].describe()` in a loop over `ShopItem[]`. Java runs the subclass's own version each time. `ShopItem.fromLine` is a small factory: it reads the type code in `shop_items.txt` and creates the right subclass.

**`User`, `Student` and `Admin`.** `User` is abstract with `roleCode()`, `showMenu(App, InputReader)` and `toFileLine()`. After login, `Main` calls `user.showMenu(app, in)`: a `Student` gets the student menu and an `Admin` the lecturer menu, from the same line of code. `UserManager` keeps both in one `User[]`.

**Exceptions.** The five shop exceptions extend `GameException`, so code that only needs the message catches `GameException` once, while the website's shop list catches `InsufficientCoinsException` and `ItemLimitReachedException` separately to show different states.

### Data files

All in `backend/data/`, one record per line, fields separated by `|`. Blank lines and lines starting with `#` are ignored. A broken line is skipped with a message; it never stops the program.

| File | Line format | Example line |
|---|---|---|
| `users.txt` | `role\|username\|pin\|nickname\|coins\|xp\|hintLevel\|boostLeft\|streak\|bestStreak` | `S\|demo\|1234\|CircuitCat\|20\|40\|1\|0\|0\|0` (older 9-field lines still load; best streak then starts at the current streak) |
| `questions.txt` | `id\|module\|topic\|difficulty\|answer\|question\|optA\|optB\|optC\|optD\|hint\|explain\|whyA\|whyB\|whyC\|whyD` | `m6aq1\|m6a\|Combinational basics\|Easy\|0\|Which of these is a combinational circuit?\|Full adder\|D flip-flop\|...` |
| `attempts.txt` | `time\|username\|questionId\|pick\|correct\|fled\|hintUsed\|coins\|xp` | `2026-12-08T10:15\|demo\|m6aq3\|2\|true\|false\|false\|2\|10` |
| `lessons.txt` | `module\|conceptId\|title` | `m6a\|half-adder\|Half adder` |
| `lesson_progress.txt` | `username\|module\|conceptId\|date` | `demo\|m6a\|half-adder\|2026-12-08` |
| `shop_items.txt` | `type\|id\|name\|price\|minLevel\|stockLimit\|value\|description` | `TUTOR\|tutor\|Bit tutor\|15\|1\|1\|10\|Bit answers your questions...` |
| `inventory.txt` | `username\|itemId\|quantity` | `demo\|hint\|1` |
| `transactions.txt` | `time\|username\|itemId\|pricePaid\|coinsAfter` | `2026-12-08T10:20\|demo\|tutor\|15\|5` |
| `game_rules.txt` | `KEY=value` | `REWARD_MEDIUM=2,10` and `LEVEL_6=250;Carry Chaser;DISCOUNT 10;10% off every shop price` |
| `ai_log.txt` | `time\|feature\|reference\|text shown` | `2026-12-08T10:30\|EXPLAIN\|m6aq1\|You picked the D flip-flop, but...` |
| `reports/leaderboard_report.txt` | plain text table | `1      NandNinja      6       Carry Chaser       260` |
| `reports/class_results_report.txt` | plain text table | `demo   CircuitCat   2   1   50%   11/47   2   50   11` |
| `config.txt` (not committed) | `KEY=value` | `MODEL=ilmu-glm-5.3` |

In `questions.txt`, `answer` is 0 to 3 (option A to D) and `difficulty` is Easy, Medium, Hard or Trap. In `shop_items.txt`, `value` means the new hint level (UPGRADE), the boosted answers (BOOST) or the lesson concepts needed (TUTOR). `questions.txt` and `lessons.txt` were made once from the website's question banks by `backend/tools/export_banks.js`; the site's own files were not changed.

---

## 3. Implementation details

### Arrays and counters instead of collections

The only `java.util` class used is `Scanner`. Every list is a plain array plus an `int` counter that says how many slots are in use. When an array is full we make one twice as big and copy across. Deleting moves the later items one place left. Searching is a `for` loop.

Adding, growing when full (`QuestionBank`):

```java
private void append(Question q) {
    if (count == items.length) {
        Question[] bigger = new Question[items.length * 2];
        for (int i = 0; i < count; i++) {
            bigger[i] = items[i];
        }
        items = bigger;
    }
    items[count] = q;
    count++;
}
```

Removing (`QuestionBank.delete`):

```java
for (int i = 0; i < count; i++) {
    if (items[i].getId().equals(id)) {
        for (int j = i; j < count - 1; j++) {
            items[j] = items[j + 1];   // move every later question one place left
        }
        items[count - 1] = null;
        count--;
        save();
        return;
    }
}
throw new QuestionNotFoundException("There is no question with id " + id + ".");
```

Sorting: selection sort (`Leaderboard.ranked`). It works on a copy, so the order in `users.txt` never changes. Each pass finds the best remaining student and swaps it into place:

```java
for (int i = 0; i < list.length - 1; i++) {
    int best = i;
    for (int j = i + 1; j < list.length; j++) {
        if (comesBefore(list[j], list[best])) {   // more XP; equal XP: nickname A to Z
            best = j;
        }
    }
    Student swap = list[i];
    list[i] = list[best];
    list[best] = swap;
}
```

Other arrays: `User[]` (`UserManager`), `ShopItem[]` (`Shop`), `Attempt[]` (`QuizService`), three parallel arrays in `Inventory` (`String[] owners`, `String[] itemIds`, `int[] quantities`) and in `LessonService`, `int[]` level thresholds in `GameRules`, `String[]` session tokens.

### Key methods and business rules

| Method | Rule |
|---|---|
| `QuizService.grade(student, questionId, pick, hintUsed, keepStreak)` | Java checks the answer. The first correct answer to a question pays the reward for its difficulty; a repeat pays only 2 XP. A streak of 3 or more adds 1 coin. A Boost doubles the coins. A wrong answer or Flee resets the streak unless a Flee charm was spent. Saves `users.txt` and appends to `attempts.txt` |
| `QuizService.masteredCount(username, module)` | Counts the different questions of one chapter answered right at least once (a nested loop skips a question already counted). The Profile shows it as Combinational and Sequential mastery |
| `Student.setStreak(n)` | Also raises the best streak when the new streak is higher; the best streak never goes down |
| `GameRules.levelFor(xp)` | The highest level whose XP threshold is reached; capped at level 10, extra XP is kept |
| `Inventory.grantPerks(user, rules, levelBefore, levelAfter)` | On level-up, gives the free items of every level passed (levels 4, 7, 9) |
| `Shop.priceFor(item, student)` | Price minus the level discount (10% at level 6, 15% at 8, 20% at 10), rounded to the nearest coin |
| `Shop.checkPurchase(student, item, lessonsDone)` | In order: the item's own rule (`checkCanBuy`), the stock limit or already owned, then the coins. Throws the matching exception |
| `Shop.buy(student, itemId, lessonsDone)` | Checks again, takes the coins, adds the item, applies permanent items at once, saves, logs to `transactions.txt` |
| `Shop.useItem(student, itemId)` | Takes one item from the inventory (or throws `ItemNotOwnedException`) and calls its own `use()` |
| `LessonService.complete(student, module, concept)` | The first finish of a lesson concept pays 2 coins and 5 XP; a repeat pays nothing |
| `Leaderboard.ranked(students)` | Selection sort by XP; equal XP goes to the nickname from A to Z (level follows XP, so equal XP means equal level) |
| `QuizService.mistakes(username)` | Questions whose latest attempt by this student was wrong or fled |

### Game rules

All numbers live in `game_rules.txt` and `shop_items.txt`, so the game can be rebalanced without changing code.

**Rewards**

| Event | Coins | XP |
|---|---|---|
| First correct answer, Easy | 1 | 5 |
| First correct answer, Medium | 2 | 10 |
| First correct answer, Hard or Trap | 3 | 15 |
| Streak of 3 or more (each first correct answer) | +1 | |
| Boost active | coins x2 | |
| Correct again (repeat) | 0 | 2 |
| Wrong or fled | 0 | 0 |
| Lesson concept finished for the first time | 2 | 5 |
| New account | 10 | 0 |

**Shop items**

| Item | Class | Price | Needs | Most held | Effect |
|---|---|---|---|---|---|
| Bit tutor | `TutorItem` | 15 | 10 lesson concepts | 1 (permanent) | Unlocks Ask Bit |
| Hint scroll | `HintItem` | 3 | | 10 | Shows the hint; with upgrades crosses out wrong options |
| Flee charm | `FleeItem` | 4 | | 5 | Flee without losing the streak |
| Boost | `BoostItem` | 6 | level 2 | 3 | Double coins for the next 10 answers |
| Hint upgrade, level 2 | `HintUpgradeItem` | 10 | level 3 | 1 (permanent) | Scrolls cross out 1 wrong option |
| Hint upgrade, level 3 | `HintUpgradeItem` | 20 | level 5 | 1 (permanent) | Scrolls cross out 2 wrong options |

**Levels**

| Level | XP | Title | Perk |
|---|---|---|---|
| 1 | 0 | Loose Wire | |
| 2 | 30 | Pull-up Resistor | Boost appears in the shop |
| 3 | 70 | Gate Keeper | Hint upgrade level 2 appears |
| 4 | 120 | Truth Teller | A free hint scroll |
| 5 | 180 | Mux Wrangler | Hint upgrade level 3 appears |
| 6 | 250 | Carry Chaser | 10% off every shop price |
| 7 | 330 | Edge Rider | A free Flee charm |
| 8 | 420 | Latch Smith | 15% off every shop price |
| 9 | 520 | Clock Master | Two free hint scrolls |
| 10 | 650 | Flip-Flop Sage | 20% off every shop price, top title |

### Custom exceptions

| Exception | Thrown when | Thrown in | Caught in |
|---|---|---|---|
| `InvalidInputException` | Username not 3 to 12 letters or digits, taken, or PIN not 4 digits; Ask Bit question empty, over 300 characters, or unknown topic | `UserManager.register`, `TutorChat.ask` | `Main.register`, `Student.askBit`, `ApiHandler` (400) |
| `InvalidNicknameException` | Nickname not 3 to 12 letters or digits, or taken (any case) | `UserManager.register` | `Main.register`, `ApiHandler` (400) |
| `LoginFailedException` | Wrong username or PIN | `UserManager.login` | `Main.logIn`, `ApiHandler` (401) |
| `QuestionNotFoundException` | Admin edits or deletes an unknown id | `QuestionBank.get`, `delete` | `Admin.editQuestion`, `deleteQuestion` |
| `InsufficientCoinsException` | Price higher than the balance | `Shop.checkPurchase` | `Student.shop`, `ApiHandler` (400, or state "coins") |
| `LevelTooLowException` | Level below the item's minimum | `ShopItem.checkCanBuy` | same |
| `ItemLockedException` | Bit with fewer than 10 lesson concepts done | `TutorItem.checkCanBuy` | same |
| `ItemLimitReachedException` | Already holding the most allowed, or already owning a permanent item | `Shop.checkPurchase` | same |
| `ItemNotOwnedException` | Using a hint scroll, Flee charm or Boost you do not have | `Inventory.take` | `Student.useItem`, `ApiHandler` (400) |
| `GameException` | Parent of the five above; also an unknown item id | `Shop.buy`, `Shop.useItem` | `Student`, `ApiHandler` |
| `AIServiceException` | No key, no internet, timeout, status not 200, empty or cut-off reply | `AIHelper.ask`, `AIHelper.replyText` | `MistakeExplainer.explain`, `TutorChat.ask` (show the fallback) |
| `ApiException` | Any website request that cannot be done (missing login, wrong method, bad data, body over 16 KB) | `ApiHandler` | `ApiHandler.handle` (JSON error with the status) |

Bad numbers and letters in the text menu never become exceptions at all: `InputReader` checks them and asks again.

### File I/O and restart

- **Reading:** `TextFile.readLines` uses `BufferedReader` over `FileReader` (UTF-8) and returns a `String[]` that grows as needed. A missing file gives an empty array, so a first run starts with no data instead of crashing.
- **Writing a whole file** (users, questions, shop items, inventory, reports): `TextFile.writeLines` writes a temporary `.tmp` file with `PrintWriter` and `FileWriter`, then swaps it in, so a crash halfway never leaves a half-written data file.
- **Appending** (attempts, transactions, lesson progress, AI log): `TextFile.appendLine` opens the file in append mode and adds one line.
- **When:** every change is saved at once (a graded answer, a purchase, a lesson, an admin edit). There is no separate "save" step to forget.
- **Restart:** `new App("data", config)` reads every file in its constructor: `UserManager` rebuilds `User[]`, `QuestionBank` rebuilds `Question[]`, `QuizService` reloads every attempt (so "first correct answer" still knows what was answered), `Inventory` and `LessonService` reload what each student holds and has finished. Only website logins live in memory, so after a restart the website asks you to log in again. `SelfTest` proves the round trip by creating a second `App` on the same files and comparing.
- **Two threads, one set of data:** the web server answers on its own thread while the text menu runs on the main thread. Every service method that changes shared data (grading, buying, lessons, saving) is `synchronized`, so the two never write the same file at the same time.

### How the frontend connects to the backend

The website is our GUI. Java serves it and does every calculation for it:

1. `Main` starts `WebServer` (the JDK's built-in `com.sun.net.httpserver.HttpServer`) on `http://localhost:8081/`. It serves the site's HTML, CSS and JavaScript files from the project folder, and refuses anything private (`backend/`, `docs/`, `.git`, `config.txt`).
2. Every address starting with `/api/` goes to `ApiHandler`. The browser sends a small JSON body; `ApiHandler` reads it with `Json`, calls the same service objects the text menu uses (through `App`), and answers with JSON built by `Json`.
3. Logging in returns a random 32-character session token. The page sends it back in an `X-Session` header with every request; `UserManager.findSession` turns it into the student.
4. One new script, `backend-hook.js`, connects the existing pages. The quiz calls it when a student answers, uses an item or flees; the lesson player calls it when a concept is finished. A second script, `rpg.js` (with `rpg.css`), draws the game screens in the style of a paper RPG: the title screen (`index.html`), file select (`login.html`), a corridor of doors (`world.html`), the pause menu with Profile, Ask Bit and Gear (`menu.html`), the shop (`shop.html`), the battle arena with a rewards screen (`battle.html`) and the notice board (`board.html`). These scripts contain no game rules: they only call the endpoints and show the replies. When nobody is logged in, or the page is opened without the Java server, the site keeps working on its own as before.

| Method and path | Sends | Gets back |
|---|---|---|
| `POST /api/register` | username, pin, nickname | token, nickname, coins |
| `POST /api/login`, `POST /api/logout` | username, pin / nothing | token, nickname / ok |
| `GET /api/profile` | | level, title, perk, XP to next level, coins, hint level, boost, streak, best streak, discount, lessons done, tutor owned, questions answered and answered right, 6A and 6B mastery (different questions answered right, out of the chapter's bank) |
| `POST /api/quiz/answer` | qid, pick (-1 = flee), hint, charm | correct, first time, coins, XP, balance, level, level-up, title, gift, streak |
| `POST /api/quiz/explain` | qid, pick | text, source (`ai` or `fallback`) |
| `GET /api/shop`, `POST /api/shop/buy` | / item | items with your price, state and reason / message, balance |
| `GET /api/inventory` | | items held, hint level, boosted answers |
| `POST /api/items/use` | item, qid | hint and options to cross out, or Boost switched on |
| `GET /api/leaderboard` | | top 10 (nickname, level, title, XP), your rank |
| `POST /api/lessons/complete` | module, concept | first time, coins, XP, lessons done |
| `GET /api/tutor/topics`, `POST /api/tutor/ask` | / topic, question | topics / text, source |

The page never decides anything that matters: Java re-checks every purchase, grades every answer itself, and takes a Flee charm from the inventory before keeping a streak.

### AI features

Both features follow one rule: **Java works out the facts and the AI only explains them.** Every request goes through `AIHelper.ask(String prompt)`, which builds the JSON request by hand, sends it with `HttpURLConnection` (5 s to connect, 20 s to answer), and reads `choices[0].message.content` from the reply with `indexOf` and `substring`. The key is read from `config.txt`. If anything fails, `AIHelper` throws `AIServiceException`, the feature catches it and shows a fallback written in Java, and the program carries on. Every text shown is appended to `ai_log.txt` with the time, the feature and the question id or topic. Prompts never contain a username, nickname or PIN.

**Feature 1: Explain my mistake** (`MistakeExplainer`, free for every student). After a wrong answer, Java sends the question, the four options, the student's choice, the correct answer, the stored reason the choice is tempting, and the stored explanation. The AI writes 80 words or fewer, to the student, in plain text.

- Example input: question m6aq1 "Which of these is a combinational circuit?", correct answer A) Full adder, student picked B) D flip-flop.
- Example output (real reply, ILMU `ilmu-glm-5.3`): "You picked the D flip-flop, but flip-flops are sequential, not combinational. The key test is memory: does the output depend only on what's happening right now, or also on what happened before? A flip-flop stores one bit, so its output depends on the past. A full adder is combinational because its outputs depend only on its current inputs A, B and Cin. My tip: before answering, ask yourself "does this circuit remember anything?" If yes, it's sequential."
- Fallback: "Bit's notes (the AI tutor is offline): " followed by the stored reason and explanation.
- Where: "Ask Bit to explain your mistake?" in the text menu's mistakes review; the "Explain this" button after a wrong answer on the website.

**Feature 2: Ask Bit** (`TutorChat`, unlocked by buying the Bit tutor). The student picks one of the 22 topics and types one question (1 to 300 characters; Java rejects anything else). Java picks the three stored explanations from that topic that share the most words with the question and sends them as Bit's notes. The AI answers in 80 words or fewer; if the question is not about digital logic it must reply `OFF_TOPIC`, which Java replaces with a fixed, friendly refusal. The reply is labelled "AI answer: check it against your notes."

- Example input: topic Latches, "Why is S=R=1 not allowed in an SR latch?"
- Example output (real reply): "In an SR latch built with NOR gates, S = R = 1 puts a 1 on an input of each gate, so both Q and Q' go to 0. That breaks the basic rule that Q' must be the complement of Q, which is why this state is called invalid or forbidden. There is also a race problem if you then set both inputs to 0 at once, since the final value depends on gate delays."
- Off-topic ("Give me a recipe for nasi lemak"): "I can only help with combinational and sequential circuits. Try a question about the topic you picked."
- Fallback: "Bit is offline right now. Here are Bit's notes on Latches: " followed by the stored notes.

---

## 4. Requirements checklist

| Requirement | Where it is shown |
|---|---|
| Java backend: all logic, rules, storage, file I/O and exceptions in Java | `backend/src`; the website scripts only call endpoints |
| At least 10 classes | 48 classes in 4 packages |
| Scanner text menu with business rules for every role | `Student.showMenu` (8 options), `Admin.showMenu` (9 options), `InputReader` |
| Plain arrays with counters; own add, delete, grow, search and sort; no collections | `QuestionBank`, `UserManager`, `Shop`, `Inventory`, `LessonService`, `Leaderboard` (selection sort); only `Scanner` from `java.util` |
| All data in `.txt` files, reloaded on restart; reports saved to file | Data files table; `ReportService`; `SelfTest` round trip |
| Abstract class with 2+ subclasses overriding methods | `ShopItem` (5 subclasses), `User` (2 subclasses) |
| Custom exceptions thrown and caught; invalid input never crashes | Custom exceptions table; `InputReader`; every endpoint turns errors into a JSON message; `SelfTest` fuzzes bad data, keyboard input and JSON |
| AI feature through `AIHelper.ask`, `HttpURLConnection`, hand-built JSON, key in `config.txt`, fallback, `ai_log.txt` | AI features section |
| GUI uses the backend for all processing | Frontend connection section |

Week 1 to 10 topics: variables and data types (`Student` fields, `int`, `boolean`, `String`, `char`), operators (rewards, discount `(price * (100 - percent) + 50) / 100`), if and switch (menus, `ShopItem.fromLine`), loops (every search and the sort), methods, arrays (above), String handling (`Json`, `TextFile.split`, `Question.plain`), Scanner input (`InputReader`), classes and objects, constructors, encapsulation (private fields with getters), static members (`TextFile`, `Json`, `Leaderboard`, `Menus`).

---

## 5. Challenges (notes to expand)

- **No collections.** Every list needed its own grow, delete and sort loops; parallel arrays (`Inventory`) replace a map.
- **JSON without libraries.** Reading a key safely meant walking the object key by key, so a key name inside another value is never mistaken for a key. `SelfTest` throws 2,000 random bodies at it.
- **Two front ends, one set of rules.** The text menu and the website share one `App`, and `synchronized` stops the two threads writing at the same time.
- **Trusting the AI.** Java grades and the prompt says the facts are correct, so the AI explains but never decides. The tutor gets Bit's notes and an off-topic rule so it stays on Chapter 6.
- **Keeping the key secret.** It lives only in `config.txt` (ignored by git); `AIHelper` never reads an error body and never prints a message that could contain the key.
