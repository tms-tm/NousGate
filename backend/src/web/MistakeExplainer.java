package web;

import quiz.Question;

/**
 * AI feature 1, "Explain my mistake" (free for everyone). Java has already graded the answer;
 * this sends the question, the student's choice, the correct option and the stored explanations,
 * and asks the AI to put them in plain words. If the AI fails, the stored explanation is shown instead.
 */
public class MistakeExplainer {
    private AIHelper ai;
    private AiLog log;

    public MistakeExplainer(AIHelper ai, AiLog log) {
        this.ai = ai;
        this.log = log;
    }

    /** Explains why pick (0 to 3, a wrong option) is wrong. Never fails: the fallback is the stored text. */
    public AiReply explain(Question q, int pick) {
        try {
            String reply = AIHelper.tidy(ai.ask(prompt(q, pick)), 90);
            log.write("EXPLAIN", q.getId(), reply);
            return new AiReply(reply, true);
        } catch (AIServiceException e) {
            String text = "Bit's notes (the AI tutor is offline): " + Question.plain(q.getWhy(pick)) + " " + Question.plain(q.getExplain());
            log.write("EXPLAIN", q.getId(), "FALLBACK (" + e.getMessage() + ") " + text);
            return new AiReply(text, false);
        }
    }

    /** The prompt. Only question content goes in: never a username, nickname or PIN. */
    static String prompt(Question q, int pick) {
        StringBuilder p = new StringBuilder();
        p.append("You are Bit, a patient tutor for first-year university students learning digital logic ");
        p.append("(combinational and sequential circuits). A student answered this multiple-choice question wrongly. ");
        p.append("The facts below are correct; use them and do not change the correct answer.\n\n");
        p.append("Question: ").append(Question.plain(q.getText())).append('\n');
        for (int k = 0; k < 4; k++) {
            p.append("- ").append(Question.plain(q.getOption(k))).append('\n');
        }
        p.append("Student's choice: ").append(Question.plain(q.getOption(pick))).append('\n');
        p.append("Correct answer: ").append(Question.plain(q.getOption(q.getAnswer()))).append('\n');
        p.append("Why the student's choice is tempting but wrong: ").append(Question.plain(q.getWhy(pick))).append('\n');
        p.append("Explanation of the correct answer: ").append(Question.plain(q.getExplain())).append("\n\n");
        p.append("Talk to the student as \"you\". In 80 words or fewer, explain why their choice is wrong and ");
        p.append("give one tip to avoid this mistake next time. Plain text only: no markdown, no lists, no headings. ");
        // the website shuffles the options, so a letter such as "B" could point at the wrong one
        p.append("Name an option by what it says, never by a letter.");
        return p.toString();
    }
}
