package web;

import core.InvalidInputException;
import quiz.Question;
import quiz.QuestionBank;

/**
 * AI feature 2, "Ask Bit" (unlocked by buying the Bit tutor). The student picks a topic and asks one
 * question. Java checks the input, attaches Bit's stored notes on the topic, and asks the AI to answer
 * from them. Off-topic questions get a fixed reply; if the AI fails, the notes themselves are shown.
 */
public class TutorChat {
    public static final int MAX_QUESTION = 300;
    private static final String OFF_TOPIC = "I can only help with combinational and sequential circuits. "
            + "Try a question about the topic you picked.";

    private AIHelper ai;
    private AiLog log;
    private QuestionBank bank;

    public TutorChat(AIHelper ai, AiLog log, QuestionBank bank) {
        this.ai = ai;
        this.log = log;
        this.bank = bank;
    }

    /** The topics a student can pick from (both modules). */
    public String[] topics() {
        return bank.topics("");
    }

    /**
     * Answers one question about one topic.
     * Throws InvalidInputException for an unknown topic or an empty or too long question,
     * so nothing invalid ever reaches the AI.
     */
    public AiReply ask(String topic, String question) throws InvalidInputException {
        String q = question == null ? "" : question.trim();
        if (q.length() == 0) {
            throw new InvalidInputException("Type a question for Bit first.");
        }
        if (q.length() > MAX_QUESTION) {
            throw new InvalidInputException("Keep your question to " + MAX_QUESTION + " characters or fewer.");
        }
        if (!isTopic(topic)) {
            throw new InvalidInputException("Pick one of the topics in the list.");
        }
        String[] notes = notesFor(topic, q);
        try {
            String reply = ai.ask(prompt(topic, q, notes)).trim();
            if (reply.toUpperCase().startsWith("OFF_TOPIC")) {
                reply = OFF_TOPIC;
            } else {
                reply = AIHelper.tidy(reply, 90);
            }
            log.write("TUTOR", topic, reply);
            return new AiReply(reply, true);
        } catch (AIServiceException e) {
            String text = "Bit is offline right now. Here are Bit's notes on " + topic + ": " + notes[0]
                    + (notes.length > 1 ? " " + notes[1] : "");
            log.write("TUTOR", topic, "FALLBACK (" + e.getMessage() + ") " + text);
            return new AiReply(text, false);
        }
    }

    private boolean isTopic(String topic) {
        String[] all = topics();
        for (int i = 0; i < all.length; i++) {
            if (all[i].equals(topic)) {
                return true;
            }
        }
        return false;
    }

    /**
     * Up to 3 stored explanations from the topic, best match first: each question scores one point for
     * every word of 4 or more letters from the student's question that appears in it.
     */
    String[] notesFor(String topic, String question) {
        Question[] list = bank.filter("", topic);
        int[] score = new int[list.length];
        String[] words = question.toLowerCase().split("[^a-z0-9]+");
        for (int i = 0; i < list.length; i++) {
            String text = (Question.plain(list[i].getText()) + " " + Question.plain(list[i].getExplain())).toLowerCase();
            for (int w = 0; w < words.length; w++) {
                if (words[w].length() >= 4 && text.indexOf(words[w]) > -1) {
                    score[i]++;
                }
            }
        }
        int n = Math.min(3, list.length);
        String[] notes = new String[n];
        boolean[] used = new boolean[list.length];
        for (int k = 0; k < n; k++) {
            int best = -1;
            for (int i = 0; i < list.length; i++) {
                if (!used[i] && (best == -1 || score[i] > score[best])) {
                    best = i;
                }
            }
            used[best] = true;
            notes[k] = Question.plain(list[best].getExplain());
        }
        return notes;
    }

    /** The prompt: the topic, Bit's notes and the student's question. No username, nickname or PIN. */
    static String prompt(String topic, String question, String[] notes) {
        StringBuilder p = new StringBuilder();
        p.append("You are Bit, a friendly tutor for first-year university students revising WIX1003 Chapter 6: ");
        p.append("combinational circuits (adders, subtractors, MUX, DEMUX, decoders, encoders, comparators, code converters) ");
        p.append("and sequential circuits (latches, flip-flops, timing diagrams, registers, counters).\n\n");
        p.append("Topic the student picked: ").append(topic).append('\n');
        p.append("Bit's notes on this topic (they are correct; prefer them):\n");
        for (int i = 0; i < notes.length; i++) {
            p.append(i + 1).append(". ").append(notes[i]).append('\n');
        }
        p.append("\nStudent's question: ").append(question).append("\n\n");
        p.append("Rules: if the question is not about digital logic circuits, reply with exactly OFF_TOPIC. ");
        p.append("Otherwise answer in 80 words or fewer, talking to the student as \"you\", in plain text with no markdown, ");
        p.append("lists or headings. The student cannot see the notes, so never mention them or their numbers. ");
        p.append("If you are not sure, say so and suggest re-reading the lesson on this topic.");
        return p.toString();
    }
}
