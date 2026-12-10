I'm Adam Go Zi Yang, a member of the NousGate team (FOP project, Group 72,
"DinoIsOne"). Our group wrote the project on one shared laptop, so every commit on
GitHub shows only one account. I want to fix that honestly: add a "Team" section to
the README that explains this and lists who built what, and commit it under my name
with co-author credit for the others. Run each command in the terminal and show me
the result.

Repo: https://github.com/tms-tm/NousGate   Branch: java-backend

Rules:
- Never use git push --force, never rebase, amend or rewrite history, never touch main.
- Never change commit dates; this commit uses today's real date.
- Never commit backend/config.txt or anything with an API key.
- If I already have an old clone of this repo, don't use it; clone fresh.

Steps:
1. Clone fresh and switch branch:
     git clone https://github.com/tms-tm/NousGate.git NousGate-fresh
     cd NousGate-fresh
     git checkout java-backend
2. Set my identity for this repo only. Ask me for my GitHub email; don't guess:
     git config user.name "Adam Go Zi Yang"
     git config user.email "<my GitHub email>"
3. In README.md, add this section just above "## How to run":

   ## Team

   DinoIsOne (Group 72), lecturer Prof. Ts. Dr. Nor Badrul Anuar bin Juma'at.

   | Member | Matric No. | Built |
   |---|---|---|
   | Wong Yik Sheng (leader) | 26006212 | `core` package: users, log in, files, text menus, self-test |
   | Tan Yong Sheng | 26005695 | `quiz` package: question bank, grading, lessons, reports |
   | Adam Go Zi Yang | 26060924 | `game` package: shop, items, inventory, levels, leaderboard |
   | Bryan Yeo Chin Kiat | 26006041 | `web` package: web server, API, AI tutor |

   We worked together on one shared laptop, so most commits show a single GitHub
   account. The table above and section 8 of the report show who wrote each part.

4. Show me `git diff` and wait for my OK.
5. Ask me for Wong's, Tan's and Bryan's GitHub emails (the ones on their GitHub
   accounts). Then commit with co-author lines, one per teammate:

     git commit -am "Add the team and who built each package to the README" \
       -m "Co-authored-by: Wong Yik Sheng <EMAIL>
   Co-authored-by: Tan Yong Sheng <EMAIL>
   Co-authored-by: Bryan Yeo Chin Kiat <EMAIL>"

   On Windows PowerShell, use separate -m flags instead of the backslash line break.
6. Push normally:  git push origin java-backend
   If it's rejected because the branch moved, stop and tell me; don't force anything.
7. Show `git log -1` so I can check that I'm the author and the co-authors are listed.
