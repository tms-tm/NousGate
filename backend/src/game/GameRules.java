package game;

import core.TextFile;

/**
 * Every game number, read from game_rules.txt (KEY=value lines), so balancing means editing a
 * text file, not code: rewards per difficulty, the streak bonus, level thresholds, titles and perks.
 */
public class GameRules {
    private static final int MAX_LEVELS = 20;

    // index 0 Easy, 1 Medium, 2 Hard, 3 Trap (the order of Question.DIFFICULTIES)
    private int[] rewardCoins = {1, 2, 3, 3};
    private int[] rewardXp = {5, 10, 15, 15};
    private int streakBonusAt = 3;
    private int streakBonusCoins = 1;
    private int repeatXp = 2;
    private int lessonCoins = 2;
    private int lessonXp = 5;
    private int startCoins = 10;

    // level n is at index n - 1
    private int[] levelXp = new int[MAX_LEVELS];
    private String[] levelTitle = new String[MAX_LEVELS];
    private String[] levelPerk = new String[MAX_LEVELS];
    private String[] levelPerkText = new String[MAX_LEVELS];
    private int levels = 0;

    /** Loads the rules. Missing keys keep their defaults; a file with no levels gets a single level 1. */
    public GameRules(String path) {
        String[] lines = TextFile.readLines(path);
        for (int i = 0; i < lines.length; i++) {
            int eq = lines[i].indexOf('=');
            if (eq < 1) {
                continue;
            }
            String key = lines[i].substring(0, eq).trim();
            String value = lines[i].substring(eq + 1).trim();
            try {
                read(key, value);
            } catch (NumberFormatException e) {
                System.out.println("Skipped a bad rule in " + path + ": " + lines[i]);
            }
        }
        if (levels == 0) {
            levelXp[0] = 0;
            levelTitle[0] = "Beginner";
            levelPerk[0] = "NONE";
            levelPerkText[0] = "";
            levels = 1;
        }
    }

    /** Applies one KEY=value line. */
    private void read(String key, String value) {
        if (key.startsWith("REWARD_")) {
            int d = indexOfDifficulty(key.substring(7));
            if (d >= 0) {
                int[] pair = pair(value);
                rewardCoins[d] = pair[0];
                rewardXp[d] = pair[1];
            }
        } else if (key.equals("STREAK_BONUS")) {
            int[] pair = pair(value);
            streakBonusAt = pair[0];
            streakBonusCoins = pair[1];
        } else if (key.equals("REPEAT_XP")) {
            repeatXp = Integer.parseInt(value);
        } else if (key.equals("LESSON_REWARD")) {
            int[] pair = pair(value);
            lessonCoins = pair[0];
            lessonXp = pair[1];
        } else if (key.equals("START_COINS")) {
            startCoins = Integer.parseInt(value);
        } else if (key.startsWith("LEVEL_")) {
            // LEVEL_n=xp;title;perk code;perk in words. Levels must be listed 1, 2, 3 ... in order.
            int n = Integer.parseInt(key.substring(6));
            String[] f = value.split(";", -1);
            if (n == levels + 1 && n <= MAX_LEVELS && f.length == 4) {
                levelXp[n - 1] = Integer.parseInt(f[0].trim());
                levelTitle[n - 1] = f[1].trim();
                levelPerk[n - 1] = f[2].trim();
                levelPerkText[n - 1] = f[3].trim();
                levels = n;
            }
        }
    }

    /** "2,10" becomes {2, 10}. */
    private static int[] pair(String value) {
        int comma = value.indexOf(',');
        if (comma < 0) {
            throw new NumberFormatException("expected two numbers");
        }
        return new int[] {Integer.parseInt(value.substring(0, comma).trim()), Integer.parseInt(value.substring(comma + 1).trim())};
    }

    /** EASY, MEDIUM, HARD or TRAP to 0 to 3. */
    private static int indexOfDifficulty(String name) {
        String[] names = {"EASY", "MEDIUM", "HARD", "TRAP"};
        for (int i = 0; i < names.length; i++) {
            if (names[i].equals(name)) {
                return i;
            }
        }
        return -1;
    }

    /** The level for an amount of XP: the highest level whose threshold is reached. Capped at the top level. */
    public int levelFor(int xp) {
        int level = 1;
        for (int n = 1; n <= levels; n++) {
            if (xp >= levelXp[n - 1]) {
                level = n;
            }
        }
        return level;
    }

    /** XP needed to reach a level (level 1 needs 0). */
    public int xpForLevel(int level) {
        if (level < 1) {
            return 0;
        }
        return levelXp[Math.min(level, levels) - 1];
    }

    public String titleFor(int level) {
        return levelTitle[Math.max(1, Math.min(level, levels)) - 1];
    }

    /** The perk code of a level, such as NONE, FREE hint 1 or DISCOUNT 10. */
    public String perkFor(int level) {
        return levelPerk[Math.max(1, Math.min(level, levels)) - 1];
    }

    /** The perk of a level in plain words, for the profile. */
    public String perkTextFor(int level) {
        return levelPerkText[Math.max(1, Math.min(level, levels)) - 1];
    }

    /** Percent off shop prices at a level: the last DISCOUNT perk at or below it (0 if none). */
    public int discountFor(int level) {
        int percent = 0;
        for (int n = 1; n <= Math.min(level, levels); n++) {
            String[] perk = levelPerk[n - 1].split(" ");
            if (perk.length == 2 && perk[0].equals("DISCOUNT")) {
                try {
                    percent = Integer.parseInt(perk[1]);
                } catch (NumberFormatException e) {
                    System.out.println("Bad perk in game_rules.txt for level " + n);
                }
            }
        }
        return percent;
    }

    public int maxLevel() {
        return levels;
    }

    /** Coins for a first correct answer at difficulty d (0 Easy to 3 Trap). */
    public int coinsFor(int d) {
        return d < 0 ? 0 : rewardCoins[d];
    }

    public int xpFor(int d) {
        return d < 0 ? 0 : rewardXp[d];
    }

    public int getStreakBonusAt() {
        return streakBonusAt;
    }

    public int getStreakBonusCoins() {
        return streakBonusCoins;
    }

    public int getRepeatXp() {
        return repeatXp;
    }

    public int getLessonCoins() {
        return lessonCoins;
    }

    public int getLessonXp() {
        return lessonXp;
    }

    public int getStartCoins() {
        return startCoins;
    }
}
