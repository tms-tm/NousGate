package quiz;

import core.TextFile;

/**
 * One multiple-choice question from questions.txt. Text fields may hold small HTML
 * (subscripts like A<sub>0</sub>) because the website shows them; plain() turns them into console text.
 */
public class Question {
    /** The four difficulty levels, in reward order. */
    public static final String[] DIFFICULTIES = {"Easy", "Medium", "Hard", "Trap"};

    private String id;
    private String module;
    private String topic;
    private String difficulty;
    private int answer;
    private String text;
    private String[] options;
    private String hint;
    private String explain;
    private String[] why;

    public Question(String id, String module, String topic, String difficulty, int answer, String text,
                    String[] options, String hint, String explain, String[] why) {
        this.id = id;
        this.module = module;
        this.topic = topic;
        this.difficulty = difficulty;
        this.answer = answer;
        this.text = text;
        this.options = options;
        this.hint = hint;
        this.explain = explain;
        this.why = why;
    }

    /** Reads one line of questions.txt (16 fields). Returns null when the line is broken. */
    public static Question fromLine(String line) {
        String[] f = TextFile.split(line);
        if (f.length != 16) {
            return null;
        }
        int answer;
        try {
            answer = Integer.parseInt(f[4]);
        } catch (NumberFormatException e) {
            return null;
        }
        if (answer < 0 || answer > 3 || difficultyIndex(f[3]) < 0) {
            return null;
        }
        String[] options = {f[6], f[7], f[8], f[9]};
        String[] why = {f[12], f[13], f[14], f[15]};
        return new Question(f[0], f[1], f[2], f[3], answer, f[5], options, f[10], f[11], why);
    }

    /** The question's line in questions.txt. */
    public String toFileLine() {
        return id + "|" + module + "|" + topic + "|" + difficulty + "|" + answer + "|" + text + "|"
                + options[0] + "|" + options[1] + "|" + options[2] + "|" + options[3] + "|" + hint + "|" + explain + "|"
                + why[0] + "|" + why[1] + "|" + why[2] + "|" + why[3];
    }

    /** 0 for Easy up to 3 for Trap, or -1 if the name is not a difficulty. */
    public static int difficultyIndex(String name) {
        for (int i = 0; i < DIFFICULTIES.length; i++) {
            if (DIFFICULTIES[i].equals(name)) {
                return i;
            }
        }
        return -1;
    }

    /** True when pick (0 to 3) is the correct option. */
    public boolean isCorrect(int pick) {
        return pick == answer;
    }

    /**
     * Turns the website's HTML into plain text for the console and for AI prompts:
     * A<sub>0</sub> becomes A0, 2<sup>n</sup> becomes 2^n, and symbols become plain words.
     */
    public static String plain(String html) {
        String s = html.replace("<sup>", "^").replace("&oplus;", "XOR").replace("&minus;", "-")
                .replace("&times;", "x").replace("&rarr;", "->").replace("&middot;", ".");
        StringBuilder out = new StringBuilder();
        boolean inTag = false;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '<') {
                inTag = true;
            } else if (c == '>' && inTag) {
                inTag = false;
            } else if (!inTag) {
                out.append(c);
            }
        }
        return out.toString().replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&");
    }

    public String getId() {
        return id;
    }

    public String getModule() {
        return module;
    }

    public String getTopic() {
        return topic;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public int getAnswer() {
        return answer;
    }

    public String getText() {
        return text;
    }

    public String getOption(int k) {
        return options[k];
    }

    public String getHint() {
        return hint;
    }

    public String getExplain() {
        return explain;
    }

    /** Why option k is tempting (or, for the answer, why it is right). */
    public String getWhy(int k) {
        return why[k];
    }

    public void setText(String text) {
        this.text = text;
    }

    public void setOption(int k, String option) {
        options[k] = option;
    }

    public void setAnswer(int answer) {
        this.answer = answer;
    }

    public void setHint(String hint) {
        this.hint = hint;
    }

    public void setExplain(String explain) {
        this.explain = explain;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
    }
}
