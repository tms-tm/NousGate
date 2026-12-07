package quiz;

/** What grading one answer produced. Returned to both the text menu and the website. */
public class GradeResult {
    private boolean tracked;
    private boolean correct;
    private boolean firstTime;
    private int coins;
    private int xp;
    private int balance;
    private int level;
    private boolean levelUp;
    private String title;
    private String gift = "";

    public GradeResult(boolean tracked, boolean correct, boolean firstTime, int coins, int xp, int balance,
                       int level, boolean levelUp, String title) {
        this.tracked = tracked;
        this.correct = correct;
        this.firstTime = firstTime;
        this.coins = coins;
        this.xp = xp;
        this.balance = balance;
        this.level = level;
        this.levelUp = levelUp;
        this.title = title;
    }

    /** The result for a question Java does not hold (a review question from an earlier module). */
    public static GradeResult notTracked() {
        return new GradeResult(false, false, false, 0, 0, 0, 0, false, "");
    }

    /** One plain sentence about the reward, for the text menu. */
    public String describeReward() {
        String s;
        if (!correct) {
            s = "No reward this time.";
        } else if (firstTime) {
            s = "+" + coins + " coins, +" + xp + " XP.";
        } else {
            s = "You already got this one right before, so no coins this time (+" + xp + " XP).";
        }
        if (levelUp) {
            s = s + " LEVEL UP! You are now level " + level + ", " + title + ".";
        }
        if (gift.length() > 0) {
            s = s + " " + gift;
        }
        return s;
    }

    public boolean isTracked() {
        return tracked;
    }

    public boolean isCorrect() {
        return correct;
    }

    public boolean isFirstTime() {
        return firstTime;
    }

    public int getCoins() {
        return coins;
    }

    public int getXp() {
        return xp;
    }

    public int getBalance() {
        return balance;
    }

    public int getLevel() {
        return level;
    }

    public boolean isLevelUp() {
        return levelUp;
    }

    public String getTitle() {
        return title;
    }

    /** Free items from the levels just reached, such as "Level 4 gift: A free hint scroll.", or "". */
    public String getGift() {
        return gift;
    }

    public void setGift(String gift) {
        this.gift = gift;
    }
}
