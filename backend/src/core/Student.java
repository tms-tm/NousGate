package core;

import game.GameException;
import game.GameRules;
import game.HintItem;
import game.Inventory;
import game.Leaderboard;
import game.Shop;
import game.ShopItem;
import quiz.GradeResult;
import quiz.LessonService;
import quiz.Question;
import quiz.QuestionBank;
import quiz.QuizService;
import web.AiReply;
import web.TutorChat;

/**
 * A student account: the player. Holds the game state (coins, XP, hint level, boost, streak)
 * and overrides showMenu with the student menu.
 */
public class Student extends User {
    private int coins;
    private int xp;
    private int hintLevel;
    private int boostLeft;
    private int streak;
    private int bestStreak;

    public Student(String username, String pin, String nickname, int coins, int xp, int hintLevel, int boostLeft, int streak) {
        super(username, pin, nickname);
        this.coins = coins;
        this.xp = xp;
        this.hintLevel = hintLevel;
        this.boostLeft = boostLeft;
        this.streak = streak;
        this.bestStreak = streak;
    }

    public int getCoins() {
        return coins;
    }

    public int getXp() {
        return xp;
    }

    public int getHintLevel() {
        return hintLevel;
    }

    public int getBoostLeft() {
        return boostLeft;
    }

    public int getStreak() {
        return streak;
    }

    /** Adds coins (a negative amount spends them; callers check the balance first). */
    public void addCoins(int amount) {
        coins = coins + amount;
    }

    public void addXp(int amount) {
        xp = xp + amount;
    }

    /** Hint level only ever goes up (1, 2 or 3). */
    public void setHintLevel(int level) {
        if (level > hintLevel) {
            hintLevel = level;
        }
    }

    public void addBoost(int answers) {
        boostLeft = boostLeft + answers;
    }

    /** Uses up one boosted answer. Returns true if this answer was boosted. */
    public boolean useBoostAnswer() {
        if (boostLeft > 0) {
            boostLeft--;
            return true;
        }
        return false;
    }

    public void setStreak(int streak) {
        this.streak = streak;
        if (streak > bestStreak) {
            bestStreak = streak;
        }
    }

    public int getBestStreak() {
        return bestStreak;
    }

    /** Loading only: the best streak saved in users.txt (never below the current streak). */
    public void setBestStreak(int best) {
        if (best > bestStreak) {
            bestStreak = best;
        }
    }

    /** Used only by the admin's leaderboard reset. */
    public void resetXp() {
        xp = 0;
        streak = 0;
    }

    @Override
    public String roleCode() {
        return "S";
    }

    @Override
    public String toFileLine() {
        return "S|" + getUsername() + "|" + getPin() + "|" + getNickname() + "|" + coins + "|" + xp + "|"
                + hintLevel + "|" + boostLeft + "|" + streak + "|" + bestStreak;
    }

    /** The student menu. */
    @Override
    public void showMenu(App app, InputReader in) {
        while (true) {
            System.out.println();
            System.out.println("=== Student menu (" + getNickname() + ", " + coins + " coins) ===");
            System.out.println("1. Take a quiz");
            System.out.println("2. Review my mistakes");
            System.out.println("3. My profile");
            System.out.println("4. Shop");
            System.out.println("5. My items");
            System.out.println("6. Leaderboard");
            System.out.println("7. My lessons");
            System.out.println("8. Ask Bit (AI tutor)");
            System.out.println("0. Log out");
            int choice = in.readInt("Choose: ", 0, 8);
            switch (choice) {
                case 1:
                    takeQuiz(app, in);
                    break;
                case 2:
                    reviewMistakes(app, in);
                    break;
                case 3:
                    showProfile(app);
                    break;
                case 4:
                    shop(app, in);
                    break;
                case 5:
                    myItems(app, in);
                    break;
                case 6:
                    showLeaderboard(app);
                    break;
                case 7:
                    showLessons(app);
                    break;
                case 8:
                    askBit(app, in);
                    break;
                default:
                    return;
            }
        }
    }

    /** A text version of the battle quiz. Java grades every answer and pays the rewards. */
    private void takeQuiz(App app, InputReader in) {
        QuestionBank bank = app.getQuestions();
        String module = Menus.pickModule(in, true);
        String topic = Menus.pickTopic(bank, module, in);
        Question[] pool = bank.filter(module, topic);
        if (pool.length == 0) {
            System.out.println("No questions match. Pick another module or topic.");
            return;
        }
        int size = in.readInt("How many questions (1 to " + pool.length + ")? ", 1, pool.length);
        QuestionBank.shuffle(pool);

        int correct = 0;
        for (int n = 0; n < size; n++) {
            Question q = pool[n];
            int[] order = {0, 1, 2, 3};
            QuestionBank.shuffle(order);
            System.out.println();
            System.out.println("Question " + (n + 1) + " of " + size + "  [" + q.getDifficulty() + "] " + q.getTopic());
            System.out.println(Question.plain(q.getText()));
            for (int pos = 0; pos < 4; pos++) {
                System.out.println("  " + "ABCD".charAt(pos) + ". " + Question.plain(q.getOption(order[pos])));
            }
            boolean hintUsed = false;
            char c = in.readChoice("Your answer (A-D), H for a hint scroll, or F to flee and see the answer: ", "ABCDHF");
            if (c == 'H') {
                hintUsed = useHint(app, q, order);
                c = in.readChoice("Your answer (A-D), or F to flee: ", "ABCDF");
            }
            boolean keepStreak = false;
            ShopItem charm = app.getShop().findType("FLEE");
            if (c == 'F' && charm != null && app.getShop().getInventory().count(getUsername(), charm.getId()) > 0
                    && in.confirm("Use a Flee charm to keep your streak of " + streak + "?")) {
                keepStreak = useItem(app, charm.getId());
            }
            int pick = c == 'F' ? -1 : order["ABCD".indexOf(c)];

            GradeResult r = app.getQuiz().grade(this, q.getId(), pick, hintUsed, keepStreak);
            if (r.isCorrect()) {
                correct++;
                System.out.println("Correct! " + q.getWhy(pick));
            } else {
                if (pick >= 0) {
                    System.out.println("Not quite. " + q.getWhy(pick));
                }
                System.out.println("The answer is: " + Question.plain(q.getOption(q.getAnswer())));
            }
            System.out.println(Question.plain(q.getExplain()));
            System.out.println(r.describeReward());
        }
        System.out.println();
        System.out.println("Round complete: " + correct + " of " + size + " correct. You have " + coins + " coins and " + xp + " XP.");
    }

    /** Reads a hint scroll: shows the hint and, with upgrades, crosses out wrong options by their shown letter. */
    private boolean useHint(App app, Question q, int[] order) {
        ShopItem scroll = app.getShop().findType("HINT");
        if (scroll == null || !useItem(app, scroll.getId())) {
            return false;
        }
        System.out.println("Hint: " + Question.plain(q.getHint()));
        int[] removed = ((HintItem) scroll).optionsToRemove(q, hintLevel);
        for (int i = 0; i < removed.length; i++) {
            for (int pos = 0; pos < 4; pos++) {
                if (order[pos] == removed[i]) {
                    System.out.println("Crossed out: " + "ABCD".charAt(pos));
                }
            }
        }
        return true;
    }

    /** Uses one consumable and prints what happened. Returns false (with the reason) when it could not. */
    private boolean useItem(App app, String itemId) {
        try {
            System.out.println(app.getShop().useItem(this, itemId));
            return true;
        } catch (GameException e) {
            System.out.println(e.getMessage());
            return false;
        }
    }

    /** Lists every item with this student's price and whether it can be bought, then buys one. */
    private void shop(App app, InputReader in) {
        Shop shop = app.getShop();
        int lessonsDone = app.getLessons().doneCount(getUsername());
        while (true) {
            ShopItem[] items = shop.getItems();
            System.out.println();
            System.out.println("=== Shop (you have " + coins + " coins) ===");
            for (int i = 0; i < items.length; i++) {
                String state;
                try {
                    shop.checkPurchase(this, items[i], lessonsDone);
                    state = "For sale.";
                } catch (GameException e) {
                    state = e.getMessage();
                }
                System.out.println((i + 1) + ". " + items[i].describe());
                System.out.println("   Your price: " + shop.priceFor(items[i], this) + " coins. " + state);
            }
            int choice = in.readInt("Buy which item (0 to go back)? ", 0, items.length);
            if (choice == 0) {
                return;
            }
            try {
                System.out.println(shop.buy(this, items[choice - 1].getId(), lessonsDone));
            } catch (GameException e) {
                System.out.println(e.getMessage());
            }
        }
    }

    /** Shows what this student holds and lets them switch on a Boost (scrolls and charms are used in a quiz). */
    private void myItems(App app, InputReader in) {
        ShopItem[] items = app.getShop().getItems();
        Inventory inv = app.getShop().getInventory();
        System.out.println();
        for (int i = 0; i < items.length; i++) {
            int held = inv.count(getUsername(), items[i].getId());
            if (held > 0) {
                System.out.println("- " + items[i].getName() + (items[i].isConsumable() ? " x" + held : " (yours for good)"));
            }
        }
        System.out.println("Hint level " + hintLevel + ", boosted answers left: " + boostLeft + ".");
        ShopItem boost = app.getShop().findType("BOOST");
        if (boost != null && inv.count(getUsername(), boost.getId()) > 0 && in.confirm("Switch on a Boost now?")) {
            useItem(app, boost.getId());
        }
    }

    /** The top 10 by XP, and this student's own place. */
    private void showLeaderboard(App app) {
        GameRules rules = app.getRules();
        Student[] ranked = Leaderboard.ranked(app.getUsers().students());
        Student[] top = Leaderboard.top(ranked, 10);
        System.out.println();
        for (int i = 0; i < top.length; i++) {
            int level = rules.levelFor(top[i].getXp());
            System.out.println((i + 1) + ". " + top[i].getNickname() + "  level " + level + " " + rules.titleFor(level)
                    + "  " + top[i].getXp() + " XP" + (top[i] == this ? "  <- you" : ""));
        }
        System.out.println("Your place: " + Leaderboard.rankOf(ranked, this) + " of " + ranked.length + ".");
    }

    /** Lesson progress for both modules. Lessons themselves are on the website. */
    private void showLessons(App app) {
        LessonService lessons = app.getLessons();
        String[] modules = {"m6a", "m6b"};
        String[] names = {"6A Combinational circuits", "6B Sequential circuits"};
        for (int m = 0; m < modules.length; m++) {
            System.out.println();
            System.out.println(names[m] + ": " + lessons.doneCount(getUsername(), modules[m]) + " of " + lessons.total(modules[m]) + " concepts done");
            String[] list = lessons.checklist(getUsername(), modules[m]);
            for (int i = 0; i < list.length; i++) {
                System.out.println("  " + list[i]);
            }
        }
        System.out.println("Finish lessons on the website to earn coins and XP.");
    }

    /** Lists the questions whose latest attempt was wrong, and shows any of them in full. */
    private void reviewMistakes(App app, InputReader in) {
        QuizService quiz = app.getQuiz();
        Question[] mistakes = quiz.mistakes(getUsername());
        if (mistakes.length == 0) {
            System.out.println("No mistakes to review. Take a quiz, and any question you miss will appear here.");
            return;
        }
        while (true) {
            System.out.println();
            for (int i = 0; i < mistakes.length; i++) {
                String text = Question.plain(mistakes[i].getText());
                if (text.length() > 60) {
                    text = text.substring(0, 57) + "...";
                }
                System.out.println((i + 1) + ". " + text);
            }
            int choice = in.readInt("Open which one (0 to go back)? ", 0, mistakes.length);
            if (choice == 0) {
                return;
            }
            Question q = mistakes[choice - 1];
            int pick = quiz.lastPick(getUsername(), q.getId());
            System.out.println();
            Menus.printQuestion(q, true);
            if (pick >= 0) {
                System.out.println("You picked " + "ABCD".charAt(pick) + ". " + q.getWhy(pick));
            } else {
                System.out.println("You fled this one.");
            }
            System.out.println(Question.plain(q.getExplain()));
            if (pick >= 0 && in.confirm("Ask Bit to explain your mistake?")) {
                printReply(app.getExplainer().explain(q, pick));
            }
        }
    }

    /** Ask Bit: pick a topic, type one question, read Bit's answer. Empty question goes back. */
    private void askBit(App app, InputReader in) {
        if (!app.getShop().hasTutor(this)) {
            System.out.println("Ask Bit needs the Bit tutor. Buy it in the shop once you have finished "
                    + "enough lesson concepts on the website.");
            return;
        }
        TutorChat tutor = app.getTutor();
        String[] topics = tutor.topics();
        for (int i = 0; i < topics.length; i++) {
            System.out.println((i + 1) + ". " + topics[i]);
        }
        int choice = in.readInt("Topic (0 to go back): ", 0, topics.length);
        if (choice == 0) {
            return;
        }
        while (true) {
            String question = in.readLine("Your question for Bit (Enter to go back): ").trim();
            if (question.length() == 0) {
                return;
            }
            try {
                printReply(tutor.ask(topics[choice - 1], question));
            } catch (InvalidInputException e) {
                System.out.println(e.getMessage());
            }
        }
    }

    private static void printReply(AiReply reply) {
        System.out.println();
        System.out.println(reply.isFromAi() ? "Bit (AI answer, check it against your notes):" : "Bit:");
        System.out.println(reply.getText());
    }

    /** Level, title, XP to the next level and the other game numbers. */
    private void showProfile(App app) {
        GameRules rules = app.getRules();
        int level = rules.levelFor(xp);
        System.out.println();
        System.out.println(getNickname() + ": level " + level + ", " + rules.titleFor(level));
        if (level < rules.maxLevel()) {
            System.out.println("XP: " + xp + " (" + (rules.xpForLevel(level + 1) - xp) + " more to level " + (level + 1) + ")");
        } else {
            System.out.println("XP: " + xp + " (top level reached)");
        }
        System.out.println("Coins: " + coins + "   Hint level: " + hintLevel + "   Boosted answers left: " + boostLeft + "   Streak: " + streak);
        System.out.println("Lesson concepts done: " + app.getLessons().doneCount(getUsername()) + " of " + app.getLessons().total("")
                + "   Bit tutor: " + (app.getShop().hasTutor(this) ? "yours" : "not yet"));
        int percent = rules.discountFor(level);
        if (percent > 0) {
            System.out.println("Shop discount: " + percent + "%");
        }
    }
}
