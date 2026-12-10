diff --git a/README.md b/README.md
index 67cd359..e3fd46a 100644
--- a/README.md
+++ b/README.md
@@ -49,6 +49,18 @@ Each question is one line of 16 fields separated by `|`: id, module, topic, diff
 
 If the lecturer edits or deletes a question id that does not exist, `QuestionBank` throws a `QuestionNotFoundException`.
 
+## AI tutor
+
+Bit has two AI features. **Explain my mistake** is free: after a wrong answer, Bit explains why that option is wrong and gives one tip (`MistakeExplainer`). **Ask Bit** is unlocked by buying the Bit tutor in the shop: you pick a topic and ask one question of up to 300 characters, and Bit answers using its notes on that topic (`TutorChat`). Off-topic questions get a fixed reply.
+
+Java grades every answer before the AI is involved. The AI only explains: each prompt gives it the correct answer and the stored explanations and tells it not to change the answer, so it never decides what is right. Prompts hold only question content, never a username, nickname or PIN.
+
+`AIHelper` is the only class that calls the AI. It sends one request with `HttpURLConnection` (5 s to connect, 20 s to answer), using the key in `backend/config.txt`.
+
+If there is no key, no internet, a timeout, an error status, or an empty or cut-off reply, `AIHelper` throws an `AIServiceException`. The feature catches it and shows Bit's offline notes instead: the stored explanation for that question, or Bit's notes on the topic. The reply is then marked `"source":"fallback"` instead of `"ai"`.
+
+`AiLog` adds every reply shown, AI or fallback, to `backend/data/ai_log.txt` as one line (time, feature, question id or topic, reply). Fallback lines start with FALLBACK and the reason.
+
 ## Folders
