package quiz;

import core.Student;
import core.TextFile;
import core.UserManager;
import game.GameRules;
import game.Inventory;
import java.time.LocalDateTime;

/**
 * Grades answers and keeps every attempt (attempts.txt).
 * This is the only place that decides whether an answer is right and what it earns,
 * for both the text menu and the website.
 */
public class QuizService {
    private QuestionBank bank;
    private UserManager users;
    private GameRules rules;
    private Inventory inventory;
    private String path;
    private Attempt[] attempts = new Attempt[256];
    private int count = 0;

    /** Loads attempts.txt so earlier answers still count after a restart. */
    public QuizService(QuestionBank bank, UserManager users, GameRules rules, Inventory inventory, String path) {
        this.bank = bank;
        this.users = users;
        this.rules = rules;
        this.inventory = inventory;
        this.path = path;
        String[] lines = TextFile.readLines(path);
        for (int i = 0; i < lines.length; i++) {
            Attempt a = Attempt.fromLine(lines[i]);
            if (a != null) {
                append(a);
            }
        }
    }

    /**
     * Grades one answer and pays the reward.
     * pick is the option index 0 to 3 as stored, or -1 for Flee.
     * Rules: the first correct answer to a question pays the full reward for its difficulty;
     * a streak of 3 or more adds a bonus coin; a Boost doubles the coins; a repeat pays only a little XP;
     * a wrong answer or Flee resets the streak unless a Flee charm keeps it (keepStreak).
     * A question Java does not hold (an earlier module's review question) is not tracked at all.
     */
    public synchronized GradeResult grade(Student s, String questionId, int pick, boolean hintUsed, boolean keepStreak) {
        Question q = bank.find(questionId);
        if (q == null || pick < -1 || pick > 3) {
            return GradeResult.notTracked();
        }
        boolean fled = pick == -1;
        boolean correct = !fled && q.isCorrect(pick);
        boolean firstTime = correct && !hasCorrect(s.getUsername(), questionId);
        int levelBefore = rules.levelFor(s.getXp());
        boolean boosted = s.useBoostAnswer();

        int coins = 0;
        int xp = 0;
        if (correct) {
            s.setStreak(s.getStreak() + 1);
            if (firstTime) {
                int d = Question.difficultyIndex(q.getDifficulty());
                coins = rules.coinsFor(d);
                xp = rules.xpFor(d);
                if (s.getStreak() >= rules.getStreakBonusAt()) {
                    coins = coins + rules.getStreakBonusCoins();
                }
                if (boosted) {
                    coins = coins * 2;
                }
            } else {
                xp = rules.getRepeatXp();
            }
        } else if (!keepStreak) {
            s.setStreak(0);
        }
        s.addCoins(coins);
        s.addXp(xp);
        users.save();

        Attempt a = new Attempt(LocalDateTime.now().withNano(0).toString(), s.getUsername(), questionId, pick,
                correct, fled, hintUsed, coins, xp);
        append(a);
        TextFile.appendLine(path, a.toFileLine());

        int levelAfter = rules.levelFor(s.getXp());
        GradeResult r = new GradeResult(true, correct, firstTime, coins, xp, s.getCoins(), levelAfter,
                levelAfter > levelBefore, rules.titleFor(levelAfter));
        r.setGift(inventory.grantPerks(s.getUsername(), rules, levelBefore, levelAfter));
        return r;
    }

    /** Number of answers (correct and not) this student has given. */
    public synchronized int attemptCount(String username) {
        int n = 0;
        for (int i = 0; i < count; i++) {
            if (attempts[i].getUsername().equals(username)) {
                n++;
            }
        }
        return n;
    }

    /** Mastery: how many different questions of one module ("m6a" or "m6b") this student has answered right at least once. */
    public synchronized int masteredCount(String username, String module) {
        int n = 0;
        for (int i = 0; i < count; i++) {
            Attempt a = attempts[i];
            if (!a.isCorrect() || !a.getUsername().equals(username) || !a.getQuestionId().startsWith(module + "q")) {
                continue;
            }
            boolean before = false;
            for (int j = 0; j < i; j++) {
                if (attempts[j].isCorrect() && attempts[j].getUsername().equals(username)
                        && attempts[j].getQuestionId().equals(a.getQuestionId())) {
                    before = true;
                }
            }
            if (!before) {
                n++;
            }
        }
        return n;
    }

    /** Number of correct answers this student has given. */
    public synchronized int correctCount(String username) {
        int n = 0;
        for (int i = 0; i < count; i++) {
            if (attempts[i].getUsername().equals(username) && attempts[i].isCorrect()) {
                n++;
            }
        }
        return n;
    }

    /** True when this student has answered this question correctly before. */
    public synchronized boolean hasCorrect(String username, String questionId) {
        for (int i = 0; i < count; i++) {
            if (attempts[i].isCorrect() && attempts[i].getUsername().equals(username)
                    && attempts[i].getQuestionId().equals(questionId)) {
                return true;
            }
        }
        return false;
    }

    /** The option the student picked last time on this question (-1 for Flee or never answered). */
    public synchronized int lastPick(String username, String questionId) {
        int pick = -1;
        for (int i = 0; i < count; i++) {
            if (attempts[i].getUsername().equals(username) && attempts[i].getQuestionId().equals(questionId)) {
                pick = attempts[i].getPick();
            }
        }
        return pick;
    }

    /** Questions whose latest attempt by this student was wrong (or fled), oldest first. */
    public synchronized Question[] mistakes(String username) {
        String[] ids = new String[count];
        boolean[] lastWasRight = new boolean[count];
        int n = 0;
        for (int i = 0; i < count; i++) {
            if (!attempts[i].getUsername().equals(username)) {
                continue;
            }
            int at = -1;
            for (int j = 0; j < n; j++) {
                if (ids[j].equals(attempts[i].getQuestionId())) {
                    at = j;
                }
            }
            if (at == -1) {
                at = n;
                ids[n] = attempts[i].getQuestionId();
                n++;
            }
            lastWasRight[at] = attempts[i].isCorrect();
        }
        Question[] found = new Question[n];
        int k = 0;
        for (int j = 0; j < n; j++) {
            Question q = bank.find(ids[j]);
            if (!lastWasRight[j] && q != null) {
                found[k] = q;
                k++;
            }
        }
        Question[] exact = new Question[k];
        for (int j = 0; j < k; j++) {
            exact[j] = found[j];
        }
        return exact;
    }

    /** Adds to the array, growing it when full. */
    private void append(Attempt a) {
        if (count == attempts.length) {
            Attempt[] bigger = new Attempt[attempts.length * 2];
            for (int i = 0; i < count; i++) {
                bigger[i] = attempts[i];
            }
            attempts = bigger;
        }
        attempts[count] = a;
        count++;
    }
}
