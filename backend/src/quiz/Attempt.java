package quiz;

import core.TextFile;

/** One answered question: who, which question, what they picked and what they earned. A line of attempts.txt. */
public class Attempt {
    private String time;
    private String username;
    private String questionId;
    private int pick;
    private boolean correct;
    private boolean fled;
    private boolean hintUsed;
    private int coins;
    private int xp;

    public Attempt(String time, String username, String questionId, int pick, boolean correct, boolean fled,
                   boolean hintUsed, int coins, int xp) {
        this.time = time;
        this.username = username;
        this.questionId = questionId;
        this.pick = pick;
        this.correct = correct;
        this.fled = fled;
        this.hintUsed = hintUsed;
        this.coins = coins;
        this.xp = xp;
    }

    /** Reads one line of attempts.txt, or returns null when it is broken. */
    public static Attempt fromLine(String line) {
        String[] f = TextFile.split(line);
        if (f.length != 9) {
            return null;
        }
        try {
            return new Attempt(f[0], f[1], f[2], Integer.parseInt(f[3]), f[4].equals("true"), f[5].equals("true"),
                    f[6].equals("true"), Integer.parseInt(f[7]), Integer.parseInt(f[8]));
        } catch (NumberFormatException e) {
            return null;
        }
    }

    public String toFileLine() {
        return time + "|" + username + "|" + questionId + "|" + pick + "|" + correct + "|" + fled + "|" + hintUsed + "|" + coins + "|" + xp;
    }

    public String getUsername() {
        return username;
    }

    public String getQuestionId() {
        return questionId;
    }

    public int getPick() {
        return pick;
    }

    public boolean isCorrect() {
        return correct;
    }

    public int getCoins() {
        return coins;
    }

    public int getXp() {
        return xp;
    }
}
