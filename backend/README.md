# NousGate Java backend

The Java backend for NousGate, a revision site for WIX1003 Chapter 6 (6A combinational circuits, 6B sequential circuits). One program does two jobs:

- a **text menu** (Scanner) for students and the lecturer, and
- a **web server** that serves the NousGate website and answers its `/api/...` calls, so the website uses Java for all grading, rewards, the shop, the leaderboard and the AI tutor.

Both use the same objects, so there is one set of rules and one copy of the data.

## What you need

- JDK 17 or newer (`javac -version` should print 17 or higher). Nothing else: no libraries, no build tool.
- Optional: an ILMU API key for the AI features. Without one, both AI features show their fallback text and everything else works.

## 1. Set up the key (optional)

```
cd backend
copy config.example.txt config.txt      (Windows)
cp config.example.txt config.txt        (macOS / Linux)
```

Open `config.txt` and put your key after `API_KEY=`. `config.txt` is listed in `.gitignore`, so the key is never committed. Never put the key in a `.java` file.

| Setting | Default | Meaning |
|---|---|---|
| `API_KEY` | empty | ILMU key. Empty = AI fallbacks only |
| `API_URL` | `https://api.ilmu.ai/v1/chat/completions` | Chat completions endpoint (OpenAI format) |
| `MODEL` | `ilmu-glm-5.3` | Model name |
| `PORT` | `8081` | Port for the website and API |
| `HOST` | `127.0.0.1` | `0.0.0.0` lets phones on the same Wi-Fi open the site |
| `SITE_DIR` | `..` | Where the website files are, relative to `backend` |

## 2. Build and run

Windows: double-click `run.bat`, or in a terminal:

```
cd backend
build.bat
run.bat
```

macOS / Linux:

```
cd backend
sh build.sh
sh run.sh
```

Always start it from the `backend` folder (the scripts do this for you), so it finds `data/` and `config.txt`.

**NetBeans or another IDE:** open `backend/src` as the source folder, set the working directory to `backend`, and run `core.Main`.

## 3. Open the website

While the program runs, open **http://localhost:8081/** in a browser and press Play. Keep the terminal window open: closing it stops the server. To use it from a phone, set `HOST=0.0.0.0`, restart, and open `http://<this PC's IP>:8081/` on the same Wi-Fi.

The text menu runs in the same terminal at the same time.

## 4. Accounts to try

| Role | Username | PIN | Notes |
|---|---|---|---|
| Student | `demo` | `1234` | CircuitCat: 20 coins, level 2, 10 lesson concepts done, so Bit can be bought straight away |
| Lecturer (admin) | `admin` | `0000` | Text menu only |
| Classmates | `aina`, `wei`, `priya`, `haziq`, `mei`, `arjun` | see `data/users.txt` | Fill the leaderboard |

New students can register in the text menu or on the website; they start with 10 coins.

## 5. Self-test

```
cd backend
build.bat                      (or sh build.sh)
java -cp out core.SelfTest
```

It runs on temporary copies of the data files (the real `data/` is never touched) and prints `PASS` or `FAIL` for each rule: grading, rewards, purchases, every custom exception, level-ups, the leaderboard sort, broken data files, bad keyboard and JSON input, the AI fallbacks, and saving then reloading everything.

## Folders

```
backend/
  src/core/   users, menus, files, config, App, Main, SelfTest      (member 1)
  src/quiz/   questions, grading, attempts, lessons, reports        (member 2)
  src/game/   shop items, shop, inventory, levels, leaderboard      (member 3)
  src/web/    web server, API, JSON, AI helper and AI features      (member 4)
  data/       every .txt data file (seeded); reports/ is created when a report is saved
  tools/export_banks.js   made questions.txt and lessons.txt from the site's question banks (run once, with Node)
  config.example.txt      copy to config.txt
```

Every data file format is listed in `docs/REPORT-NOTES.md`. To start over with fresh data, delete `attempts.txt`, `inventory.txt`, `transactions.txt` and `ai_log.txt` from `data/`; the program recreates them.

## Troubleshooting

- **"The website could not start on port 8081"**: another program uses the port. Change `PORT` in `config.txt`. The text menu still works.
- **The site opens but nothing is saved**: open it through `http://localhost:8081/`, not by double-clicking an `.html` file.
- **AI replies start with "Bit's notes (the AI tutor is offline)" or "Bit is offline right now"**: there is no key, or no internet. That is the designed fallback; check `API_KEY` in `config.txt`.
