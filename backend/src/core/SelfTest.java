package core;

import game.GameException;
import game.GameRules;
import game.HintItem;
import game.InsufficientCoinsException;
import game.Inventory;
import game.ItemLimitReachedException;
import game.ItemLockedException;
import game.ItemNotOwnedException;
import game.Leaderboard;
import game.LevelTooLowException;
import game.Shop;
import game.ShopItem;
import java.io.File;
import quiz.GradeResult;
import quiz.Question;
import quiz.QuestionBank;
import quiz.QuestionNotFoundException;
import web.AIHelper;
import web.AIServiceException;
import web.AiReply;
import web.Json;
import web.TutorChat;

/**
 * Checks the business rules without JUnit. It copies the data files to a temporary folder,
 * so the real data is never touched. Run: java -cp out core.SelfTest
 */
public class SelfTest {
    private static int passed = 0;
    private static int failed = 0;

    public static void main(String[] args) {
        String dir = makeTestData();
        Config noKey = new Config(dir + "/no-config.txt"); // no key: every AI call uses its fallback
        App app = new App(dir, noKey);
        GameRules rules = app.getRules();

        // Loading
        check("124 questions load", app.getQuestions().count() == 124);
        check("6 shop items load", app.getShop().getItems().length == 6);
        check("10 levels load", rules.maxLevel() == 10);

        // Levels and the cap
        check("0 XP is level 1", rules.levelFor(0) == 1);
        check("29 XP is still level 1", rules.levelFor(29) == 1);
        check("30 XP is level 2", rules.levelFor(30) == 2);
        check("650 XP is level 10", rules.levelFor(650) == 10);
        check("huge XP is capped at level 10", rules.levelFor(999999) == 10);
        check("level 10 title", rules.titleFor(10).equals("Flip-Flop Sage"));

        // Registration rules
        UserManager users = app.getUsers();
        expectNickname("nickname with a space", users, "tester1", "1111", "bad name");
        expectNickname("nickname taken (any case)", users, "tester1", "1111", "circuitcat");
        expectInput("PIN that is not 4 digits", users, "tester1", "12a4", "Tester1");
        expectInput("username taken", users, "demo", "1111", "Tester1");
        Student s = null;
        try {
            s = users.register("tester1", "1111", "Tester1");
        } catch (Exception e) {
            // reported by the check below
        }
        check("good registration works", s != null && s.getCoins() == rules.getStartCoins());
        if (s == null) {
            finish();
            return;
        }

        // Grading and rewards (m6aq1 is Easy with answer 0)
        GradeResult r = app.getQuiz().grade(s, "m6aq1", 0, false, false);
        check("first correct Easy answer pays 1 coin and 5 XP", r.isCorrect() && r.isFirstTime() && r.getCoins() == 1 && r.getXp() == 5);
        r = app.getQuiz().grade(s, "m6aq1", 0, false, false);
        check("repeat correct answer pays 0 coins and 2 XP", r.isCorrect() && !r.isFirstTime() && r.getCoins() == 0 && r.getXp() == 2);
        check("streak is 2 after two correct answers", s.getStreak() == 2);
        app.getQuiz().grade(s, "m6aq1", -1, false, true);
        check("Flee with a charm keeps the streak", s.getStreak() == 2);
        r = app.getQuiz().grade(s, "m6aq1", 1, false, false);
        check("wrong answer pays nothing and resets the streak", !r.isCorrect() && r.getCoins() == 0 && s.getStreak() == 0);
        check("wrong answer appears in mistakes", app.getQuiz().mistakes("tester1").length == 1);
        app.getQuiz().grade(s, "m6aq1", 0, false, false);
        check("right again removes it from mistakes", app.getQuiz().mistakes("tester1").length == 0);
        check("review question from another module is not tracked", !app.getQuiz().grade(s, "m2q1", 0, false, false).isTracked());
        check("an option outside 0 to 3 is not tracked", !app.getQuiz().grade(s, "m6aq1", 7, false, false).isTracked());

        // Streak bonus: the third first-time correct answer in a row earns 1 extra coin
        s.setStreak(0);
        Question[] easy = firstTwoUnanswered(app, s);
        app.getQuiz().grade(s, easy[0].getId(), easy[0].getAnswer(), false, false);
        app.getQuiz().grade(s, easy[1].getId(), easy[1].getAnswer(), false, false);
        Question q3 = app.getQuestions().find("m6aq3");
        int base = rules.coinsFor(Question.difficultyIndex(q3.getDifficulty()));
        r = app.getQuiz().grade(s, "m6aq3", q3.getAnswer(), false, false);
        check("streak of 3 adds the bonus coin", r.getCoins() == base + 1);

        // Boost doubles the coins
        s.addBoost(1);
        Question q4 = app.getQuestions().find("m6bq1");
        r = app.getQuiz().grade(s, "m6bq1", q4.getAnswer(), false, false);
        int expected = (rules.coinsFor(Question.difficultyIndex(q4.getDifficulty())) + 1) * 2;
        check("Boost doubles the coins (streak bonus included)", r.getCoins() == expected && s.getBoostLeft() == 0);
        check("mastery counts each 6B question once, and only 6B", app.getQuiz().masteredCount("tester1", "m6b") == 1);
        check("best streak keeps the highest streak after a reset", s.getBestStreak() >= 4 && s.getBestStreak() >= s.getStreak());

        // Shop items: each subclass keeps its own rules (polymorphism)
        ShopItem tutor = app.getShop().find("tutor");
        check("Bit is locked with 9 lesson concepts", throwsLocked(tutor, 1, 9));
        check("Bit can be bought with 10 lesson concepts", !throwsLocked(tutor, 1, 10) && !throwsLevel(tutor, 1, 10));
        ShopItem boost = app.getShop().find("boost");
        check("Boost needs level 2", throwsLevel(boost, 1, 0) && !throwsLevel(boost, 2, 0));
        check("Bit and upgrades are permanent, scrolls are used up",
                !tutor.isConsumable() && !app.getShop().find("hint2").isConsumable() && app.getShop().find("hint").isConsumable());
        HintItem hint = (HintItem) app.getShop().find("hint");
        int[] removed = hint.optionsToRemove(q3, 3);
        check("a level 3 hint crosses out 2 different wrong options",
                removed.length == 2 && removed[0] != removed[1] && !q3.isCorrect(removed[0]) && !q3.isCorrect(removed[1]));
        check("a level 1 hint crosses out nothing", hint.optionsToRemove(q3, 1).length == 0);
        boolean described = true;
        ShopItem[] items = app.getShop().getItems();
        for (int i = 0; i < items.length; i++) {
            if (items[i].describe().length() < 10) {
                described = false;
            }
        }
        check("every item describes itself", described);

        // Buying, using and owning items
        Shop shop = app.getShop();
        Student demo = (Student) users.find("demo");
        int demoLessons = app.getLessons().doneCount("demo");
        check("demo has 10 lesson concepts done", demoLessons == 10);
        demo.addCoins(20 - demo.getCoins()); // the seed amount, whatever was played on the real data since
        check("buying Bit with no lessons is locked", buyError(shop, s, "tutor", 0) instanceof ItemLockedException);
        check("demo buys Bit for 15 coins", buyError(shop, demo, "tutor", demoLessons) == null && demo.getCoins() == 5 && shop.hasTutor(demo));
        check("the sale is logged in transactions.txt", TextFile.readLines(dir + "/transactions.txt").length == 1);
        check("Bit cannot be bought twice", buyError(shop, demo, "tutor", demoLessons) instanceof ItemLimitReachedException);
        check("hint upgrade 2 needs level 3", buyError(shop, demo, "hint2", demoLessons) instanceof LevelTooLowException);
        check("demo buys a Flee charm with 5 coins", buyError(shop, demo, "flee", demoLessons) == null && demo.getCoins() == 1);
        check("a hint scroll costs more than 1 coin", buyError(shop, demo, "hint", demoLessons) instanceof InsufficientCoinsException);
        check("coins never go below 0", demo.getCoins() == 1);
        check("using the Flee charm works once", useError(shop, demo, "flee") == null);
        check("using a charm you do not have is refused", useError(shop, demo, "flee") instanceof ItemNotOwnedException);
        check("Bit is not something you use up", useError(shop, demo, "tutor") != null);
        check("unknown item is refused", buyError(shop, demo, "laser", demoLessons) != null);
        check("hint scrolls are limited to 10 held", stockLimitHolds(shop, users));

        // Level perks: discounts and free items
        check("no discount below level 6", rules.discountFor(5) == 0);
        check("10% off at level 6, 20% at level 10", rules.discountFor(6) == 10 && rules.discountFor(10) == 20);
        Student rich = new Student("richtest", "1111", "RichTest", 0, 650, 1, 0, 0);
        check("Bit costs 12 coins at 20% off", shop.priceFor(shop.find("tutor"), rich) == 12);
        Inventory inv = shop.getInventory();
        inv.grantPerks("gifttest", rules, 3, 9);
        check("levels 4, 7 and 9 give 3 hint scrolls and 1 Flee charm", inv.count("gifttest", "hint") == 3 && inv.count("gifttest", "flee") == 1);

        // Lessons
        GradeResult lesson = app.getLessons().complete(s, "m6a", "half-adder");
        check("first lesson concept pays 2 coins and 5 XP", lesson.isTracked() && lesson.isFirstTime() && lesson.getCoins() == 2 && lesson.getXp() == 5);
        lesson = app.getLessons().complete(s, "m6a", "half-adder");
        check("finishing it again pays nothing", lesson.isTracked() && !lesson.isFirstTime() && lesson.getCoins() == 0);
        check("an unknown concept is not tracked", !app.getLessons().complete(s, "m6a", "no-such-thing").isTracked());
        check("47 lesson concepts, 1 done by the tester", app.getLessons().total("") == 47 && app.getLessons().doneCount("tester1") == 1);

        // Leaderboard and reports
        Student[] ranked = Leaderboard.ranked(users.students());
        boolean sorted = true;
        for (int i = 0; i < ranked.length - 1; i++) {
            int a = ranked[i].getXp();
            int b = ranked[i + 1].getXp();
            if (a < b || (a == b && ranked[i].getNickname().compareToIgnoreCase(ranked[i + 1].getNickname()) > 0)) {
                sorted = false;
            }
        }
        check("leaderboard is sorted by XP, ties by nickname", sorted && ranked.length == users.students().length);
        check("top 10 has at most 10", Leaderboard.top(ranked, 10).length == Math.min(10, ranked.length));
        check("every student has a place", Leaderboard.rankOf(ranked, s) > 0);
        String[] report = app.getReports().classResults(users.students());
        check("class results report lists every student", report.length == users.students().length + 4
                && TextFile.readLines(dir + "/reports/class_results_report.txt").length == report.length - 1); // readLines skips the blank line
        app.getReports().leaderboard(users.students());
        check("leaderboard report is saved", TextFile.readLines(dir + "/reports/leaderboard_report.txt").length > 3);

        // Plain text for the console and AI prompts
        check("HTML becomes plain text", Question.plain("A<sub>0</sub> &oplus; 2<sup>n</sup> &lt; 5").equals("A0 XOR 2^n < 5"));

        // Admin: add and delete a question, with the next free id
        QuestionBank bank = app.getQuestions();
        String id = bank.nextId("m6a");
        check("next id after m6aq56 is m6aq57", id.equals("m6aq57"));
        bank.add(new Question(id, "m6a", "Multiplexers", "Easy", 2, "Test?", new String[] {"a", "b", "c", "d"},
                "hint", "explain", new String[] {"w", "x", "y", "z"}));
        check("added question is found", bank.find(id) != null);
        try {
            bank.delete(id);
            check("deleted question is gone", bank.find(id) == null);
        } catch (QuestionNotFoundException e) {
            check("deleted question is gone", false);
        }
        try {
            bank.delete("nope");
            check("deleting an unknown id throws", false);
        } catch (QuestionNotFoundException e) {
            check("deleting an unknown id throws", true);
        }

        // Hand-made JSON
        String tricky = "He said \"hi\"\\ then\nleft";
        String json = "{" + Json.field("note", tricky) + "," + Json.field("pick", 2) + "," + Json.field("hint", true) + "}";
        check("JSON round trip keeps quotes, backslashes and new lines", tricky.equals(Json.get(json, "note")));
        check("JSON reads numbers and booleans", Json.getInt(json, "pick", -1) == 2 && Json.getBool(json, "hint"));
        check("JSON ignores a key name inside another value", Json.get("{\"q\":\"\\\"pick\\\":9\",\"pick\":1}", "pick").equals("1"));
        check("JSON skips nested values", "x".equals(Json.get("{\"a\":{\"b\":[1,2]},\"c\":\"x\"}", "c")));
        check("JSON missing key or broken body gives null or the default",
                Json.get(json, "nope") == null && Json.get("not json", "pick") == null && Json.getInt("{\"pick\":\"x\"}", "pick", -2) == -2);

        // Website sessions
        String token = users.startSession(s);
        check("a session token finds its student", users.findSession(token) == s && token.length() == 32);
        users.endSession(token);
        check("logging out ends the session", users.findSession(token) == null && users.findSession(null) == null);

        // AI features (no key here, so the fallbacks are tested)
        Question q1 = app.getQuestions().find("m6aq1");
        int wrong = q1.getAnswer() == 0 ? 1 : 0;
        AiReply ex = app.getExplainer().explain(q1, wrong);
        check("explain falls back to Bit's stored notes", !ex.isFromAi() && ex.source().equals("fallback")
                && ex.getText().indexOf(Question.plain(q1.getWhy(wrong))) > -1);
        String[] log = TextFile.readLines(dir + "/ai_log.txt");
        check("the fallback is written to ai_log.txt", log.length == 1 && log[0].indexOf("|EXPLAIN|m6aq1|FALLBACK") > -1);
        TutorChat chat = app.getTutor();
        String topic = chat.topics()[0];
        expectTutorRefuses("an empty question", chat, topic, "   ");
        expectTutorRefuses("a 301-character question", chat, topic, "x".repeat(TutorChat.MAX_QUESTION + 1));
        expectTutorRefuses("an unknown topic", chat, "Cooking", "What is a latch?");
        try {
            AiReply t = chat.ask(topic, "How does this work?");
            check("Ask Bit falls back to the topic notes", !t.isFromAi() && t.getText().startsWith("Bit is offline"));
        } catch (InvalidInputException e) {
            check("Ask Bit falls back to the topic notes", false);
        }
        check("both AI replies are logged", TextFile.readLines(dir + "/ai_log.txt").length == 2);
        try {
            String okJson = "{\"choices\":[{\"message\":{\"role\":\"assistant\",\"content\":\"A latch is \\\"level\\\" triggered.\"},\"finish_reason\":\"stop\"}]}";
            check("the AI reply text is read from the JSON", AIHelper.replyText(okJson).equals("A latch is \"level\" triggered."));
        } catch (AIServiceException e) {
            check("the AI reply text is read from the JSON", false);
        }
        try {
            AIHelper.replyText("{\"choices\":[{\"message\":{\"content\":\"Half an ans\"},\"finish_reason\":\"length\"}]}");
            check("a cut-off AI reply counts as a failure", false);
        } catch (AIServiceException e) {
            check("a cut-off AI reply counts as a failure", true);
        }
        check("tidy removes markdown and line breaks", AIHelper.tidy("**Bold** text\n# here", 80).equals("Bold text here"));
        check("tidy cuts a long reply after the last full sentence", AIHelper.tidy("One two. " + "word ".repeat(100), 10).equals("One two."));

        // Bad keyboard input is asked again, never a crash
        InputReader keys = new InputReader(new java.util.Scanner("abc\n99999999999\n-5\n\n3\nz\nAB\nb\nhi\nthis is far too long\nhello\nmaybe\ny\n"));
        check("readInt skips letters, overflow and out-of-range numbers", keys.readInt("", 1, 5) == 3);
        check("readChoice skips wrong letters and takes lower case", keys.readChoice("", "ABC") == 'B');
        check("readText skips text that is too short or too long", keys.readText("", 3, 10).equals("hello"));
        check("confirm asks again until Y or N", keys.confirm(""));

        // More bad registrations
        expectInput("an empty username", users, "", "1111", "Nobody1");
        expectInput("a 13-letter username", users, "abcdefghijklm", "1111", "Nobody1");
        expectInput("a username with |", users, "bad|name", "1111", "Nobody1");
        expectInput("a 5-digit PIN", users, "tester9", "12345", "Nobody1");
        expectNickname("a nickname with |", users, "tester9", "1111", "Bad|Nick");
        expectNickname("a 2-letter nickname", users, "tester9", "1111", "ab");

        // JSON reader never throws on garbage
        boolean jsonSafe = true;
        String[] garbage = {"", "{", "}", "{\"", "{\"pick\"", "{\"pick\":", "{\"a\":\"\\u12\"}", "{\"a\":\"\\uZZZZ\"}",
            "[1,2]", "null", "{\"pick\":99999999999}", "{{{{[[[[", "{\"a\":[{\"b\":\"]\"}],\"pick\":2}"};
        for (int i = 0; i < garbage.length; i++) {
            try {
                Json.get(garbage[i], "pick");
                Json.getInt(garbage[i], "pick", -2);
            } catch (RuntimeException e) {
                jsonSafe = false;
            }
        }
        for (int i = 0; i < 2000 && jsonSafe; i++) {
            String chars = "{}[]\":,\\ abu0129tn-";
            StringBuilder random = new StringBuilder();
            int length = (int) (Math.random() * 40);
            for (int k = 0; k < length; k++) {
                random.append(chars.charAt((int) (Math.random() * chars.length())));
            }
            try {
                Json.getInt(random.toString(), "a", 0);
            } catch (RuntimeException e) {
                jsonSafe = false;
                System.out.println("JSON input that broke the reader: " + random);
            }
        }
        check("garbage and 2000 random JSON bodies never crash the reader", jsonSafe);
        check("an overflowing number gives the default", Json.getInt("{\"pick\":99999999999}", "pick", -2) == -2);
        check("a value after a nested array is still found", Json.getInt("{\"a\":[{\"b\":\"]\"}],\"pick\":2}", "pick", -2) == 2);

        // Broken data files: bad lines are skipped, good ones still load
        checkBrokenData();

        // Everything survives a restart
        int coins = s.getCoins();
        int xp = s.getXp();
        int best = s.getBestStreak();
        App again = new App(dir, noKey);
        User back = again.getUsers().find("tester1");
        check("coins and XP reload from users.txt", back instanceof Student && ((Student) back).getCoins() == coins && ((Student) back).getXp() == xp);
        check("best streak reloads from users.txt", back instanceof Student && ((Student) back).getBestStreak() == best);
        check("attempts reload from attempts.txt", again.getQuiz().hasCorrect("tester1", "m6aq1"));
        check("questions reload unchanged", again.getQuestions().count() == 124);
        check("items reload from inventory.txt", again.getShop().hasTutor((Student) again.getUsers().find("demo")));
        check("lesson progress reloads", again.getLessons().doneCount("tester1") == 1);

        finish();
    }

    /** Copies the seed data files into a fresh temporary folder and returns its path. */
    private static String makeTestData() {
        String dir = System.getProperty("java.io.tmpdir") + File.separator + "nousgate-selftest";
        String[] files = {"questions.txt", "game_rules.txt", "shop_items.txt", "users.txt", "lessons.txt", "lesson_progress.txt",
            "attempts.txt", "ai_log.txt", "inventory.txt", "transactions.txt"};
        new File(dir, "reports/class_results_report.txt").delete();
        new File(dir, "reports/leaderboard_report.txt").delete();
        for (int i = 0; i < files.length; i++) {
            new File(dir, files[i]).delete();
            if (i < 6) { // the rest start empty
                String[] lines = TextFile.readLines("data/" + files[i]);
                TextFile.writeLines(dir + "/" + files[i], lines, lines.length);
            }
        }
        return dir;
    }

    /** Two Easy questions in 6A the student has not answered yet (other than m6aq1 and m6aq3). */
    private static Question[] firstTwoUnanswered(App app, Student s) {
        Question[] all = app.getQuestions().filter("m6a", "");
        Question[] two = new Question[2];
        int n = 0;
        for (int i = 0; i < all.length && n < 2; i++) {
            String id = all[i].getId();
            if (!id.equals("m6aq1") && !id.equals("m6aq3") && !app.getQuiz().hasCorrect(s.getUsername(), id)) {
                two[n] = all[i];
                n++;
            }
        }
        return two;
    }

    /** Loads an App from hand-broken files: every bad line must be skipped and the good ones kept. */
    private static void checkBrokenData() {
        String dir = System.getProperty("java.io.tmpdir") + File.separator + "nousgate-broken";
        String[] names = {"users.txt", "questions.txt", "attempts.txt", "shop_items.txt", "inventory.txt",
            "game_rules.txt", "lessons.txt", "lesson_progress.txt"};
        for (int i = 0; i < names.length; i++) {
            new File(dir, names[i]).delete();
        }
        String[] users = {"S|good|1111|GoodOne|5|0|1|0|0", "S|good|2222|Again|5|0|1|0|0", "S|neg|1111|Negative|-5|0|1|0|0",
            "S|lvl|1111|BadHint|5|0|9|0|0", "S|abc|1111|Letters|five|0|1|0|0", "S|short|1111", "X|who|1111|Who|0|0|0|0|0"};
        TextFile.writeLines(dir + "/users.txt", users, users.length);
        String good = "m6aq1|m6a|Topic|Easy|0|Q?|a|b|c|d|h|e|w1|w2|w3|w4";
        String[] questions = {good, "m6aq2|m6a|Topic|Easy|7|Q?|a|b|c|d|h|e|w1|w2|w3|w4",
            "m6aq3|m6a|Topic|Impossible|0|Q?|a|b|c|d|h|e|w1|w2|w3|w4", "m6aq4|m6a|too|few"};
        TextFile.writeLines(dir + "/questions.txt", questions, questions.length);
        String[] attempts = {"t|good|m6aq1|0|true|false|false|1|5", "t|good|m6aq1|x|true|false|false|1|5", "broken"};
        TextFile.writeLines(dir + "/attempts.txt", attempts, attempts.length);
        String[] items = {"HINT|hint|Hint scroll|3|1|10|0|ok", "HINT|cheap|Bad|-3|1|10|0|negative price",
            "FLEE|flee|Flee|4|1|0|0|no stock", "LASER|laser|Laser|1|1|1|0|unknown type", "HINT|x|y|z"};
        TextFile.writeLines(dir + "/shop_items.txt", items, items.length);
        String[] inventory = {"good|hint|2", "good|flee|-4", "good|boost|lots", "short"};
        TextFile.writeLines(dir + "/inventory.txt", inventory, inventory.length);
        String[] rules = {"REWARD_EASY=lots", "LEVEL_1=0;Start;NONE;none", "LEVEL_3=99;Skipped;NONE;gap", "START_COINS=7"};
        TextFile.writeLines(dir + "/game_rules.txt", rules, rules.length);
        String[] lessons = {"m6a|c1|Concept one", "bad line"};
        TextFile.writeLines(dir + "/lessons.txt", lessons, lessons.length);
        String[] progress = {"good|m6a|c1|2026-12-08", "good|half"};
        TextFile.writeLines(dir + "/lesson_progress.txt", progress, progress.length);

        App broken = new App(dir, new Config(dir + "/none.txt"));
        check("broken users.txt: only the one good student loads", broken.getUsers().students().length == 1
                && ((Student) broken.getUsers().find("good")).getNickname().equals("GoodOne"));
        check("broken questions.txt: only the good question loads", broken.getQuestions().count() == 1);
        check("broken attempts.txt: only the good attempt loads", broken.getQuiz().attemptCount("good") == 1);
        check("broken shop_items.txt: only the good item loads", broken.getShop().getItems().length == 1);
        check("broken inventory.txt: only the good row loads", broken.getShop().getInventory().count("good", "hint") == 2
                && broken.getShop().getInventory().count("good", "flee") == 0);
        check("broken game_rules.txt: bad values keep defaults, levels stop at a gap",
                broken.getRules().coinsFor(0) == 1 && broken.getRules().maxLevel() == 1 && broken.getRules().getStartCoins() == 7);
        check("broken lesson files: good lines load", broken.getLessons().total("") == 1 && broken.getLessons().doneCount("good") == 1);
        App empty = new App(dir + "/missing-folder", new Config(dir + "/none.txt"));
        check("missing data files start empty instead of crashing", empty.getQuestions().count() == 0 && empty.getUsers().students().length == 0);
        check("a bad PORT number falls back to the default", new Config(dir + "/users.txt").getInt("PORT", 8081) == 8081);
    }

    /** Tries to buy; returns the exception, or null when the purchase went through. */
    private static GameException buyError(Shop shop, Student s, String id, int lessonsDone) {
        try {
            shop.buy(s, id, lessonsDone);
            return null;
        } catch (GameException e) {
            return e;
        }
    }

    private static GameException useError(Shop shop, Student s, String id) {
        try {
            shop.useItem(s, id);
            return null;
        } catch (GameException e) {
            return e;
        }
    }

    /** A rich student buys hint scrolls until refused: the 11th must hit the limit of 10. */
    private static boolean stockLimitHolds(Shop shop, UserManager users) {
        Student buyer = null;
        try {
            buyer = users.register("hoarder", "2222", "Hoarder");
        } catch (Exception e) {
            return false;
        }
        buyer.addCoins(100);
        for (int i = 0; i < 10; i++) {
            if (buyError(shop, buyer, "hint", 0) != null) {
                return false;
            }
        }
        return buyError(shop, buyer, "hint", 0) instanceof ItemLimitReachedException && shop.getInventory().count("hoarder", "hint") == 10;
    }

    private static void expectTutorRefuses(String name, TutorChat tutor, String topic, String question) {
        try {
            tutor.ask(topic, question);
            check("Ask Bit refuses " + name, false);
        } catch (InvalidInputException e) {
            check("Ask Bit refuses " + name, true);
        }
    }

    private static void expectNickname(String name, UserManager users, String u, String pin, String nick) {
        try {
            users.register(u, pin, nick);
            check(name + " is refused", false);
        } catch (InvalidNicknameException e) {
            check(name + " is refused", true);
        } catch (InvalidInputException e) {
            check(name + " is refused", false);
        }
    }

    private static void expectInput(String name, UserManager users, String u, String pin, String nick) {
        try {
            users.register(u, pin, nick);
            check(name + " is refused", false);
        } catch (InvalidInputException e) {
            check(name + " is refused", true);
        } catch (InvalidNicknameException e) {
            check(name + " is refused", false);
        }
    }

    private static boolean throwsLocked(ShopItem item, int level, int lessons) {
        try {
            item.checkCanBuy(level, lessons);
            return false;
        } catch (ItemLockedException e) {
            return true;
        } catch (LevelTooLowException e) {
            return false;
        }
    }

    private static boolean throwsLevel(ShopItem item, int level, int lessons) {
        try {
            item.checkCanBuy(level, lessons);
            return false;
        } catch (LevelTooLowException e) {
            return true;
        } catch (ItemLockedException e) {
            return false;
        }
    }

    private static void check(String name, boolean ok) {
        if (ok) {
            passed++;
            System.out.println("PASS  " + name);
        } else {
            failed++;
            System.out.println("FAIL  " + name);
        }
    }

    private static void finish() {
        System.out.println();
        System.out.println(passed + " passed, " + failed + " failed.");
        if (failed > 0) {
            System.exit(1);
        }
    }
}
