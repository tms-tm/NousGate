I'm Bryan Yeo Chin Kiat (NousGate team, FOP Group 72). I built the web package
(backend/src/web/): the web server, the JSON API and the AI tutor. I want to add
real documentation of my work through a pull request from my fork
(bryan-yeo-10/NousGate) to tms-tm/NousGate main.

Rules: no force-push, no rebase, no amend, no changing dates. Never commit
backend/config.txt or any API key. Do NOT create any new .md file; the only file
you change is README.md.

1. Bring my fork up to date with the team repo first:
     git remote add upstream https://github.com/tms-tm/NousGate.git   (skip if it exists)
     git fetch upstream
     git checkout main
     git merge upstream/main
   If BryanYeoChinKiat.md exists, delete it: git rm BryanYeoChinKiat.md
   Then show me `git status`.
2. Read backend/src/web/AIHelper.java, MistakeExplainer.java, TutorChat.java,
   AiReply.java, AiLog.java, AIServiceException.java and ApiHandler.java.
3. Edit README.md: add a section "## AI tutor" just above "## Folders". Under 15
   lines, plain English, only what the code actually does:
   - the two AI features: "Explain my mistake" and "Ask Bit" (unlocked by buying
     the Bit tutor in the shop)
   - Java grades every answer; the AI only explains, it never decides what's right
   - AIHelper is the only class that calls the AI (ILMU API, HttpURLConnection)
   - what happens with no key, no internet or a timeout (AIServiceException, then
     Bit's offline note)
   - every reply shown is logged to backend/data/ai_log.txt
   Show me the text and wait for my OK.
4. Show me `git diff` and wait for my OK. Only README.md should change (plus the
   deleted BryanYeoChinKiat.md if step 1 removed it).
5. Commit: git commit -am "Explain how the AI tutor works in the README"
6. Push: git push origin main
7. Open a pull request from my fork's main to tms-tm/NousGate main, titled
   "Document the AI tutor in the README", and give me the link.
