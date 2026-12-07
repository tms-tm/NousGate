# NousGate: demo video script (5 to 7 minutes)

Four presenters, one per package. Times are targets; the whole run is about 6.5 minutes. Rehearse once with a stopwatch.

## Before recording

1. Make a copy of `backend/data/` (to restore after rehearsals). Before the real take, copy it back and delete `attempts.txt`, `inventory.txt`, `transactions.txt`, `ai_log.txt` and `reports/` if they exist. Then `demo` has 20 coins, 40 XP (level 2) and 10 finished lesson concepts.
2. Check `config.txt` has the API key. Run `backend/build.bat`, then `run.bat`. Keep the terminal and a browser at `http://localhost:8081/` side by side.
3. Open in the editor, ready to show: `ShopItem.java`, `TutorItem.java`, `Shop.java` (`buy`), `Leaderboard.java`, `QuizService.java` (`grade`), `AIHelper.java` (`ask`), `TextFile.java`, `ApiHandler.java`.
4. Have `docs/UML.md` rendered as an image (mermaid.live) to show for a few seconds.
5. Run `java -cp out core.SelfTest` once off camera and keep the "passed, 0 failed" line on screen for the last segment.

## 0:00 to 0:40 Introduction (member 1)

- "We are group G__, Track 1 Student Learning, SDG 4 Quality Education. NousGate helps first-year students revise WIX1003 Chapter 6: combinational and sequential circuits."
- Show the title screen, press Play, and walk Bit along the corridor to door A (Chapter 6). Open a lesson with Bit. "The website is our GUI. Every answer, coin, purchase and AI reply is processed by our Java backend; the browser only shows the results."
- Show the UML image. "48 classes in four packages, one per member."

## 0:40 to 2:00 Code walk-through (each member, about 20 seconds)

- **Member 1, `core`:** `User` is abstract; `Student` and `Admin` override `showMenu`. `UserManager` keeps a `User[]` with a counter. `TextFile` reads with `BufferedReader` and writes a temporary file then swaps it in.
- **Member 2, `quiz`:** `QuizService.grade`: Java checks the answer, the first correct answer pays by difficulty, streak bonus, Boost doubles coins. `QuestionBank.delete` moves later items left. `ReportService` saves reports.
- **Member 3, `game`:** `ShopItem` is abstract with five subclasses. Point at `TutorItem.checkCanBuy`: it overrides the level rule with a lessons rule. `Shop.buy` throws the right exception. `Leaderboard.ranked` is a selection sort over a copy of the array.
- **Member 4, `web`:** `WebServer` serves the site and sends `/api/` to `ApiHandler`. `Json` builds and reads JSON with `indexOf` and `substring`. `AIHelper.ask` uses `HttpURLConnection` and reads the key from `config.txt`, which is in `.gitignore`.

## 2:00 to 4:30 Live demo on the website (member 3 drives, member 4 for AI)

1. **Log in:** on the title screen press Play, then "Use the demo file" (`demo` / `1234`). In the corridor press Menu (or Esc): the Profile shows level 2 Pull-up Resistor, 20 coins, 10 of 47 concepts, Bit tutor not owned.
2. **Buy a hint scroll:** walk to the Shop door, press Right to point at Hint scroll on the counter, press Enter, answer Yes in Bit's box (3 coins; the coins in the corner drop to 17). Point at Bit tutor too: "Buy?" works the same, or the coins shake if you are short.
3. **Battle:** walk to the Battle arena, pick chapter A (the bag shows 1 hint scroll), To battle, Start battle. Answer one question right: point at the gold line "+2 coins, +10 XP" that Java sent back.
4. **Use the hint:** on the next question press Item. Java takes the scroll from the inventory and sends back the hint ("0 scrolls left").
5. **Explain my mistake (AI):** answer one question wrong on purpose, press "Explain this". Bit's bubble shows the AI's explanation. Say: "Java graded it and sent the AI the facts; the AI only explains."
6. **Level up:** keep answering until 70 XP (two Hard questions, or three Medium ones, answered right for the first time). The "LEVEL UP!" burst appears and the message says level 3, Gate Keeper; the shop now offers Hint upgrade level 2.
7. **Buy Bit** in the shop (15 coins). Open Menu, Bit tab, topic Latches, ask "Why is S=R=1 not allowed in an SR latch?". Then ask "Give me a recipe for nasi lemak": Bit politely refuses.
8. **Finish the round:** the rewards screen counts up the coins and XP the round earned. Then open the Notice board door: CircuitCat's slip is the blue one and has moved up; only nicknames are shown.

If the website part fails during recording, do steps 2 to 8 in the text menu instead (student menu options 1, 4, 5, 6, 8; H in a quiz reads a hint scroll; option 2 offers "Ask Bit to explain your mistake?").

## 4:30 to 5:20 Text menu, invalid input and custom exceptions (member 1 and member 2)

In the terminal (each line is what to type and what appears):

| Type | Shows | Exception |
|---|---|---|
| Welcome menu: `abc`, then `7` | "Please type a number from 0 to 2." (asked again, no crash) | none: `InputReader` |
| `1`, `demo`, `9999` | "That username and PIN do not match." | `LoginFailedException` |
| `2`, `newkid`, `12a4`, `NewKid` | "A PIN is exactly 4 digits." | `InvalidInputException` |
| `2`, `newkid`, `1234`, `bad name` | "A nickname is 3 to 12 letters or digits, with no spaces." | `InvalidNicknameException` |
| `2`, `newkid`, `1234`, `NewKid`, then menu `4` Shop, buy `1` (Bit) | "Finish 10 more lesson concepts to unlock Bit." | `ItemLockedException` |
| same shop, buy `5` (Hint upgrade 2) | "Reach level 3 to buy Hint upgrade, level 2." | `LevelTooLowException` |
| same shop, buy `4` (Boost) | "Reach level 2 to buy Boost" | `LevelTooLowException` |
| same shop, buy `2` (hint scroll) three times, then `3` (Flee charm) | "Flee charm costs 4 coins. You have 1." | `InsufficientCoinsException` |
| log out, log in as `demo` (after buying Bit in the website demo), shop, buy `1` again | "You already own Bit tutor." | `ItemLimitReachedException` |
| as `demo` (its scroll was used in the website demo), quiz `1`, press `H` | "You have no Hint scroll. Buy one in the shop." | `ItemNotOwnedException` |
| log in as `admin` / `0000`, `3` Edit, id `zzz` | "There is no question with id zzz." | `QuestionNotFoundException` |

Every message above was checked in a scripted run of the text menu.

## 5:20 to 6:00 Admin, files and restart (member 2)

1. Admin menu `7` Class results report and `8` Leaderboard report: both print and are saved to `data/reports/`.
2. Open `data/users.txt` (demo's new coins and XP), `attempts.txt`, `inventory.txt`, `transactions.txt`, `ai_log.txt` in the editor.
3. Exit the program (`0`), run `run.bat` again, log in as `demo`: coins, XP, level, items and lessons are all as before.

## 6:00 to 6:30 AI fallback (member 4)

1. Exit, blank `API_KEY=` in `config.txt`, start again.
2. Explain a mistake: the reply starts "Bit's notes (the AI tutor is offline)". Ask Bit: "Bit is offline right now. Here are Bit's notes on ...". Everything else keeps working.
3. Show the two FALLBACK lines in `ai_log.txt`. Put the key back afterwards.

## 6:30 to 6:50 Close (member 1)

- Show `SelfTest`: "112 checks, all passing: grading, rewards, every exception, the sort, broken files, and save and reload."
- "Java does the processing, the AI only explains, and everything is saved in text files. Thank you."

## Who presents what

| Member | Package | Segments |
|---|---|---|
| 1 | `core` | Introduction, `User`/`Student`/`Admin`, `UserManager`, `TextFile`, `InputReader`; invalid input; close |
| 2 | `quiz` | `QuizService.grade`, `QuestionBank`, `LessonService`, `ReportService`; reports, files and restart |
| 3 | `game` | `ShopItem` hierarchy, `Shop`, `Inventory`, `Leaderboard`; drives the website demo |
| 4 | `web` | `WebServer`, `ApiHandler`, `Json`, `AIHelper`, both AI features; AI success and fallback |
