I'm Bryan Yeo Chin Kiat, a member of the NousGate team (FOP project, Group 72,
"DinoIsOne"). I built the web package (backend/src/web/): the web server, the JSON
API and the AI tutor. Our group coded on one shared laptop, so my work shows under
another account. I want to make an honest commit of my own: a README section that
explains how the AI tutor works. Run each command in the terminal and show me the
result.

Repo: https://github.com/tms-tm/NousGate   Branch: java-backend

Rules:
- Never use git push --force, never rebase, amend or rewrite history, never touch main.
- Never change commit dates; this commit uses today's real date.
- Never commit backend/config.txt or anything with an API key.
- If I already have an old clone of this repo, don't use it; clone fresh.

Steps:
1. Clone fresh and switch branch (if Adam pushed his commit already, it will be there):
     git clone https://github.com/tms-tm/NousGate.git NousGate-fresh
     cd NousGate-fresh
     git checkout java-backend
2. Set my identity for this repo only. Ask me for my GitHub email; don't guess:
     git config user.name "Bryan Yeo Chin Kiat"
     git config user.email "<my GitHub email>"
3. Read these files so the section is accurate to the real code:
     backend/src/web/AIHelper.java, MistakeExplainer.java, TutorChat.java,
     AiReply.java, AiLog.java, AIServiceException.java, ApiHandler.java
4. In README.md, add a section "## AI tutor" just above "## Folders". Keep it under
   15 lines, plain English, and only state what the code actually does. Cover:
   - the two AI features: "Explain my mistake" and "Ask Bit" (unlocked by buying
     the Bit tutor in the shop)
   - that Java grades every answer; the AI only explains, it never decides what's right
   - AIHelper is the only class that calls the AI (HttpURLConnection)
   - what happens when there's no key, no internet or a timeout (AIServiceException,
     then Bit's offline fallback note)
   - every reply shown is logged to backend/data/ai_log.txt
   Show me the text and wait for my OK before saving.
5. Show me `git diff` and wait for my OK.
6. Commit:
     git commit -am "Explain how the AI tutor works in the README"
7. Push normally:  git push origin java-backend
   If it's rejected because someone else pushed first, run
     git pull --rebase origin java-backend
   (this only moves my one unpushed commit), then push again. If there's a merge
   conflict, stop and tell me.
8. Show `git log -1` so I can check that I'm the author.
