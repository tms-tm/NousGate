# NousGate

A revision site for WIX1003 Chapter 6 (6A combinational circuits, 6B sequential circuits). Bit, the mascot, teaches each concept on a whiteboard, then you battle quiz questions to earn coins and XP, spend them in the shop and climb the notice board. The AI tutor explains wrong answers and answers questions about the chapter.

- **Track:** 1, Student Learning & Education
- **Backend:** Java (JDK only, no libraries). It holds every rule, the data files and the AI calls.
- **Frontend:** HTML, CSS and JavaScript, served by the Java backend and talking to it through `/api/...`.
- **Live copy:** https://nousgate.up.railway.app/
- **Report (PDF):** https://drive.google.com/file/d/1lLR6Dgw4P0Ld2mj9oTwdt69FapSn_lkX/view?usp=drive_link

## Team: DinoIsOne (Group 72)

| Member | Package |
|---|---|
| Wong Yik Sheng (leader) | `core` |
| Tan Yong Sheng | `quiz` |
| Adam Go Zi Yang | `game` |
| Bryan Yeo Chin Kiat | `web` and AI |

## How to run

You need **JDK 17 or newer** (`javac -version`). Nothing else to install.

**Windows:** double-click `backend/run.bat`.

**macOS / Linux:**

```
sh backend/run.sh
```

The script compiles the Java code and starts the server. When the terminal shows the menu, open **http://localhost:8081/** in a browser. Keep the terminal open; closing it stops the server.

Log in with the demo account: username `demo`, PIN `1234`. The lecturer (admin) account is `admin`, PIN `0000`; it works in the text menu only.

### AI key (optional)

Without a key, everything works and the AI features show Bit's offline notes. To turn the AI on, copy `backend/config.example.txt` to `backend/config.txt` and put the key after `API_KEY=`. `config.txt` is ignored by git, so the key is never committed.

## Questions and grading

The question bank is `backend/data/questions.txt`: 124 multiple-choice questions (56 in 6A, 68 in 6B) across 22 topics, each marked Easy, Medium, Hard or Trap. Lessons cover 47 concepts (24 in 6A, 23 in 6B), listed in `lessons.txt`.

Each question is one line of 16 fields separated by `|`: id, module, topic, difficulty, the right answer (0 to 3), the question, four options, a hint, an explanation, and a note on each option saying why it is right or tempting. Broken lines are skipped when the file loads.

`QuizService` grades every answer and returns a `GradeResult`: right or wrong, coins and XP earned, the new coin balance, the level, and whether the student levelled up. Only the first correct answer to a question pays the full reward for its difficulty; a streak bonus adds coins, a Boost doubles them, and a repeat earns only a little XP. A wrong answer resets the streak. Every attempt is added to `attempts.txt`, so progress survives a restart.

`LessonService` pays coins and XP the first time a student finishes a concept (saved in `lesson_progress.txt`); finishing it again pays nothing. `ReportService` writes `class_results_report.txt` and `leaderboard_report.txt` to `data/reports/` for the lecturer.

If the lecturer edits or deletes a question id that does not exist, `QuestionBank` throws a `QuestionNotFoundException`.

## Folders

```
index.html, *.html     the site's pages (home, log in, map, battle, shop, notice board, menu)
modules/               the chapter 6A and 6B lessons and practice pages
app.js, lesson.js ...  frontend scripts; backend-hook.js makes every /api call to Java
style.css, rpg.css     styles
assets/                mascot images
backend/src/           the Java code: core (users, menus, files), quiz, game (shop, items, levels), web (server, API, AI)
backend/data/          every .txt data file, already seeded
Dockerfile, start.sh   how the live copy runs on Railway
NousGate_FOP_Report.docx  the project report
```

More detail (settings, every account, the self-test and troubleshooting) is in [backend/README.md](backend/README.md).
