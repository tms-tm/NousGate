# FOP / WIX1002 Java Backend Brief (v2, with game layer)

Instructions for Claude: read this whole file, then PLAN first. Do not write any Java code until I approve the plan.

## 0. What I need from you

1. Inspect the existing project (read only). Do not modify any existing frontend file during planning.
2. Ask me the questions in section 11 in one batch.
3. Write `docs/BACKEND-PLAN.md` (see section 10).
4. Wait for my approval.
5. Then build in milestones, compiling and running after each one.

## 1. Context

- The existing project is a static study website (HTML, CSS, JavaScript) for WIX1003 Computer Systems and Organisation: teacher-led lessons with a mascot, interactive labs, worked examples, a battle-style practice quiz and a review page. Look at `index.html`, `modules/`, `modules/lessons/`, the shared JS files, and `docs/` (including `docs/m6a-coverage.md`) to confirm how it works.
- It is being reused as our WIX1002 group assignment (15% of the course grade) and FOP Hackathon 2026 entry (UM). We must add a **Java backend**.
- **Deadline: 10 December 2026, 11:00 pm**, on the hackathon portal and Spectrum (or whatever my lecturer specifies). Today is 7 December 2026, so about 3 days remain. Every mandatory requirement must work before any extra feature.
- **Scope of the submission: combinational logic and sequential circuits only.**
  - Combinational: adders, subtractors, adder-subtractor, ripple carry, overflow, BCD adder, MUX, DEMUX, decoder, encoder, priority encoder, comparator, code converters.
  - Sequential: latches (SR, D), flip-flops (SR, JK, D, T), characteristic and excitation tables, master-slave, timing.
  - Module 6A (combinational) is built. Check whether Module 6B (sequential) exists and tell me. Content for all other modules must NOT go into the backend data.
- **New: a game layer** (store, levels, leaderboards) in section 7. It motivates studying and gives our Java classes a natural design. It is second priority after the mandatory requirements.

## 2. Track and SDG (assumption: confirm with me)

- Track 1: Student Learning & Education (example: Smart Quiz & Study Tutor; example AI feature: explain incorrect answers).
- SDG 4: Quality Education.
- Team: exactly 4 students from the same OCC. File naming: `GroupNo_TrackNo_ProjectName`, for example `G05_T1_CircuitTutor.zip` (I will give the real group number and name).

## 3. Mandatory requirements (from the assignment brief and the report template)

**Core**
- Java backend. All program logic (classes, business rules, data storage, file I/O, exceptions) is written in Java.
- At least **10 Java classes**.
- A **text menu that reads input with `Scanner`**, with menus and business rules for every user role.
- Demonstrate the Java topics from Week 1 (fundamentals) to Week 10 (classes). If you need the exact topic list, ask me. Otherwise cover: variables and data types, operators, if/switch, loops, methods, arrays, String handling, Scanner input, classes, objects, constructors, encapsulation, static members.
- Clear names, consistent indentation, a comment on every class and key method. It must compile and run in NetBeans (or another IDE).

**Plain arrays only**
- Store objects in plain arrays such as `Question[]`, with a separate `int` counter for each array. Use loops for searching, adding, deleting, and sorting.
- Do NOT use the Java Collections Framework to store objects. To be safe, do not import or use any of: `ArrayList`, `LinkedList`, `HashMap`, `HashSet`, `List`, `Map`, `Set`, `Arrays`, `Collections`, streams, `Optional`. The only `java.util` class allowed is `Scanner`. Write your own array copy, grow and sort loops.
- Library methods that return collections (for example `Files.readAllLines`) are not allowed in practice. Use `BufferedReader`, `FileReader`, `PrintWriter`, `FileWriter`.

**Text files**
- Save ALL application data to `.txt` files and reload it correctly when the program restarts.
- Document every file format (file name, line format, one example line).
- Generated reports are saved to file.

**Class design and errors**
- An abstract parent class with at least two subclasses that override methods differently (inheritance and polymorphism).
- Custom exception classes for invalid situations in our project, thrown and caught correctly.
- Invalid input must never crash the program.

**AI feature (exact rules)**
- Route EVERY AI request through one class `AIHelper` with the method `String ask(String prompt)`.
- Use `java.net.HttpURLConnection` for the HTTP request and read the reply as text.
- Build and parse JSON with String methods such as `indexOf` and `substring`. No external libraries.
- Read the API key from `config.txt`. The real key must never be in the source code or the GitHub repository. Provide `config.example.txt`, add `config.txt` to `.gitignore`, and write setup instructions for the evaluator.
- If the key or internet is unavailable, `AIHelper` throws `AIServiceException`. The caller catches it, shows a clear fallback message, and the rest of the program keeps working.
- Use the AI reply in a feature that helps users. Save every AI reply shown to a user in a text log (`ai_log.txt`).
- Design preference (confirm with me): **Java computes the facts and the AI only explains them.** Feature 1: "Explain my mistake" (Java grades and finds the question, the student's choice and the stored explanation; the AI explains in plain words). Feature 2: one of a weak-topic study coach (Java counts mistakes per topic) or a circuit lab narrator (Java simulates the circuit). Each feature has a Java-written fallback (for example the stored explanation). Ask for plain text of 80 words or fewer, no markdown. Never send usernames, nicknames or PINs to the AI. Log time, feature name and question ID with each reply.

**Frontend and GUI**
- The assignment requires a GUI. The existing website is our GUI, and **the frontend must use the Java backend for all processing**. We must explain in the report and the video how the two are connected.

## 4. Frontend rules

- Never edit the existing frontend files without showing me the exact change first and getting my approval. Put everything new in a new folder such as `backend/`. The Java backend must be able to serve the existing static site files.
- The conflict you must handle: the site currently does its processing in the browser, but the rules say the frontend must use the Java backend for everything. In your plan:
  1. List what the frontend currently processes (for example quiz grading, progress, stored data, lab calculations).
  2. Propose what the backend takes over, and the endpoints needed.
  3. Describe the SMALLEST frontend hook that makes the site call the backend. Give me options if there are any.
- **New frontend pages are allowed for the game layer, as additive files only** (for example `game.html`, `game.css`, `game.js`, plus a nav link). These pages hold NO game rules: prices, rewards, XP and levels are computed in Java only, and the pages just call endpoints and display the results.
- The only change to existing quiz files is the smallest hook so the Item (hint) and Flee buttons and the quiz results talk to the backend. Show me that diff and wait for approval.
- Use `/frontend-design` for the new pages, in the existing art style (section 7.6).

## 5. Technical constraints

- Java only. No external libraries, no Maven or Gradle dependencies. JDK built-ins only. Run `java -version` and tell me which version is installed.
- Frontend connection: the JDK built-in `com.sun.net.httpserver.HttpServer`, with JSON built by hand using String methods (same technique as `AIHelper`).
- The Scanner text menu and the HTTP endpoints must call the same service classes, so there is one set of business rules.
- Keep the code at first-year level so my group can explain it in the video: classes, methods, arrays, loops, Strings. Avoid lambdas, generics, streams, records and anything advanced. Prefer clear over clever.
- Structure packages and classes so the work can be split between 4 members; each member must present their own part in the video.

## 6. Content and data

- Study the data format of the in-scope content in the frontend (for example the practice question banks and their explanations). The backend holds the in-scope content in its own `.txt` files with a documented format, copied or converted by a script or by hand. Do not edit the originals.
- Do not copy hundreds of lesson steps. Keep the backend content to what the app needs: questions with options, correct answer, topic tag (combinational or sequential), difficulty, explanation and why each wrong option is tempting; users; attempts; progress; reports.
- Roles (you may propose a better design): **Student** (quizzes, mistakes review, AI explanations, shop, inventory, profile, leaderboard) and **Admin/Lecturer** (manage questions and shop items, grant demo coins, view class results, export reports). Keep login simple (a username and PIN in a text file); no real security claims.

## 7. Game layer: store, levels, leaderboards

Purpose: reward studying and make the quiz feel like a storybook RPG. Keep all rules in Java and in data files, so balancing means editing a `.txt` file and not code.

### 7.1 Economy (suggested; you may adjust)
- Students earn **coins** and **XP** (experience points) for correct answers. Reward size depends on difficulty (easy, medium, hard, trap), with a streak bonus.
- Anti-farming rule: the first correct answer on a question gives full rewards, repeats give reduced or zero rewards. Rewards are computed only in Java, so the browser cannot award itself anything.
- Starting balance: new accounts get enough coins to buy and use each item type once, so an evaluator can see everything in a 5 to 7 minute demo.
- Rules (reward table, level thresholds, prices) are in data files such as `game_rules.txt` and `shop_items.txt`.

### 7.2 Store and items
- Abstract class `ShopItem` (name, price, description, minimum level, stock limit) with subclasses that override behaviour, for example `use(...)` and `describe()`. Suggested subclasses (original names; you may rename):
  - `HintItem`: consumable. A hint scroll that removes one wrong option or reveals the question hint. A permanent upgrade version (levels 1 to 3) makes hints stronger.
  - `FleeItem`: consumable or upgrade. Reveals the answer (the quiz's Flee action) without losing the streak or some of the reward. A permanent upgrade reduces the Flee penalty.
  - `BoostItem` (optional): a coin or XP boost for one quiz.
  - Optional cosmetic or title items.
- Inventory: a plain array of owned items with quantities and counters. Use polymorphism: loop through `ShopItem[]` and call `use()` / `describe()`.
- The existing quiz has Attack (answer), Item (hint) and Flee (reveal) buttons. Items must plug into those. Do not lock any lesson or quiz content behind purchases or levels, so evaluators can always see everything. Only perks, titles and shop items depend on level.
- Optional: an AI "tutor scroll" item that grants extra AI explanations. Do not gate the mandatory AI feature behind it.
- Custom exceptions (these double as the project's custom exceptions): `InsufficientCoinsException`, `ItemLimitReachedException`, `ItemNotOwnedException`, `LevelTooLowException`, `InvalidNicknameException`. Each is thrown in the right place and caught with a clear user message.
- Purchases are logged to `transactions.txt`.

### 7.3 Levels
- Levels 1 to 10 (suggested). XP thresholds are stored in a plain array loaded from `game_rules.txt`. Each level has an original title and a small perk (shop discount, new shop item, starting hint).
- Handle the maximum level gracefully (a cap, not a crash).
- Optional stretch: on level-up the student picks one of 3 perks.

### 7.4 Leaderboards
- Overall top 10 by XP. Optional: a per-topic board (combinational and sequential).
- Use **nicknames only**, never real names or matric numbers. Define the tie-break rule.
- Sort with your own loops over plain arrays (for example selection or bubble sort), not library sorting. Explain the sort in `docs/REPORT-NOTES.md`.
- Save a leaderboard report to `leaderboard_report.txt` (a generated report saved to file).
- Seed a few fake demo students in the data so the board looks populated. Keep a ready-made demo student account.

### 7.5 Menus and endpoints
- Student text menu adds: Shop, Inventory, Profile (level, XP, coins), Leaderboard.
- Admin text menu adds: manage shop items, grant coins for demos, reset leaderboard.
- Suggested HTTP endpoints (you may rename): `GET /api/shop`, `POST /api/shop/buy`, `GET /api/inventory`, `POST /api/items/use`, `GET /api/profile`, `GET /api/leaderboard`, and the quiz grading endpoint that returns rewards.

### 7.6 Visual style for the new pages (frontend, additive)
Inspired by the paper-cutout storybook RPG look of Paper Mario: The Thousand Year Door. Use it as a visual reference only.
- **All names, characters, items, currency, text and sounds must be original.** Do not use or imitate Nintendo characters, logos, art, music, or the game's own terms (for example Star Points, Shine Sprites, Rogueport). Our mascot Bit stays the main character.
- Shop: a paper-craft counter diorama with a shopkeeper (our own original character or Bit), items as paper cards on shelves with price tags, a coin counter that counts up, a storybook-style confirm dialog, a shake on "not enough coins".
- Levels: a profile card with a segmented XP bar, and a level-up screen with a paper burst and a comic caption.
- Leaderboard: a paper notice board with pinned cards, podium cutouts for the top 3, and the player's own row highlighted.
- Quiz items: the Item and Flee actions open like a battle item menu, and using an item animates its consumption.
- Same art style as the rest of the site, no emojis (icons only), inline SVG, no external images, responsive, respects reduced motion.

## 8. Deliverables from you

1. `backend/` with `src/`, `data/` (sample `.txt` files, including seed users and shop items), `config.example.txt`, `.gitignore`, `README.md` (how to compile, run, configure the key, and open the site), and simple build and run scripts.
2. `docs/REPORT-NOTES.md`, organised by the report template headings so we can paste into the report:
   - Class descriptions table (class, type, purpose), and the inheritance and polymorphism explanation with the overridden methods (the `ShopItem` hierarchy and any others).
   - Data files table (file, line format, one example line).
   - How arrays and counters replace collections, with a short add, remove and sort snippet.
   - Key methods and business rules table (grading, rewards, buying, level-up, leaderboard).
   - Game rules tables: rewards, shop items and prices, level thresholds.
   - Custom exceptions table (exception, when thrown, where caught).
   - File I/O explanation, including how state is restored on restart.
   - How the frontend connects to the backend.
   - AI features: what each does, how it is used, one example input and output, and the fallback behaviour.
   - Requirements checklist (the 8 template rows) with where each is shown.
3. A UML class diagram as text source (Mermaid or PlantUML) that we can render as an image.
4. A short demo script for the 5 to 7 minute video: introduction, code walk-through, live demo (quiz, buy an item, use a hint, level up, leaderboard), output files and reload after restart, invalid input triggering each custom exception, AI success and AI fallback, and what each of the 4 members presents.
5. A small self-test class (no JUnit) that checks grading, rewards, purchases, level-ups, sorting and the file round-trip.

## 9. Submission reminders (not code, for my group)

- Items: source code `.zip` (all source, the data `.txt` files, short run instructions), the project report (the template, filled in as `.docx` or `.pdf`), and a 5 to 7 minute video (MP4, or an unlisted link with open access). The assignment text says "four items" but the template lists three, so we will ask the lecturer what the fourth is.
- Register the team on the hackathon portal with UM SiswaMail accounts (compulsory).
- Report sections: Introduction (overview, 3 to 5 objectives, scope and user roles), System Design (class diagram, class descriptions, inheritance and polymorphism, data files), Implementation Details (arrays, key methods and rules, custom exceptions, file I/O, frontend connection, AI feature), screenshots, requirements checklist, challenges, conclusion, individual contribution, references (APA).

## 10. Plan and milestones

`docs/BACKEND-PLAN.md` must contain:
1. Frontend inventory (what it does now, and what the backend takes over).
2. Features, user roles and menus (including the game layer).
3. Class list (at least 10) with the inheritance hierarchy.
4. Data files and formats.
5. Custom exceptions.
6. AI feature design, including how `AIHelper` handles the request and the fallback.
7. HTTP endpoints and how the frontend connects (the minimal hook options, and the new game pages).
8. Folder layout.
9. Requirement-by-requirement checklist mapped to classes.
10. Milestones with a time estimate for 3 days.
11. Risks and the cut order.

Milestones, in this order:
- **M1:** core classes, plain arrays, text files, Scanner menu, users, questions and grading. Build the `ShopItem` hierarchy here as our required inheritance example.
- **M2:** HTTP server serving the unchanged site, and the core endpoints.
- **M3:** `AIHelper`, `AIServiceException`, fallback, `ai_log.txt`, the AI features.
- **M4:** game layer in Java: rewards, wallet, shop, inventory, levels, leaderboard, game exceptions, menus and endpoints.
- **M5:** invalid input handling, custom exceptions everywhere they apply, self-test.
- **M6:** `README.md`, `docs/REPORT-NOTES.md`, UML source, demo script.
- **M7:** game pages (store, profile and levels, leaderboard) and the quiz hook, using `/frontend-design`, after my approval of the hook.

Cut order if time runs short (cut earlier items first): M7 visual polish; optional items (BoostItem, cosmetics, per-topic leaderboard, level perk choice); M7 as a whole (the Java menus and endpoints still demonstrate the game layer); the second AI feature. Never cut the mandatory requirements in sections 3 and 6.

After each milestone: compile, run, and tell me what to demo.

## 11. Questions to ask me before planning (one batch)

1. Which AI provider do we have a key for (ILMUCode or another), and what are the endpoint, model name and request/response format? Do not guess the format.
2. Confirm Track 1 and SDG 4, or tell me the alternative. Confirm the second AI feature choice.
3. Does Module 6B (sequential) exist in the site yet?
4. Do I approve the minimal quiz hook and the new additive game pages? Show the options and the exact diff first.
5. Our group number and project name, and the exact Java Week 1 to 10 topic list if I have it.
6. Any change you recommend to the economy, items or levels in section 7, given the 3-day deadline?
