package game;

import core.Student;
import core.TextFile;

/**
 * Something sold in the shop. Abstract: every real item is a subclass that decides for itself
 * what use() does and how describe() reads. The shop and inventory loop through ShopItem[]
 * and call these methods without knowing which kind of item each one is (polymorphism).
 */
public abstract class ShopItem {
    private String id;
    private String name;
    private int price;
    private int minLevel;
    private int stockLimit;
    private int value;
    private String description;

    /**
     * value means something different per item: the hint level an upgrade gives, the number of
     * boosted answers, or the lesson concepts needed for the tutor. Items that need none store 0.
     */
    public ShopItem(String id, String name, int price, int minLevel, int stockLimit, int value, String description) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.minLevel = minLevel;
        this.stockLimit = stockLimit;
        this.value = value;
        this.description = description;
    }

    /** What happens when the item is used. Returns one sentence for the player. */
    public abstract String use(Student s);

    /** One line about the item for the shop list. */
    public abstract String describe();

    /** The item's type in shop_items.txt, such as HINT or TUTOR. */
    public abstract String typeCode();

    /** Consumables are used up; permanent items (an upgrade, the tutor) are kept. */
    public boolean isConsumable() {
        return true;
    }

    /**
     * Checks whether this player may buy the item. The usual rule is a minimum level;
     * a subclass can override it with its own rule (TutorItem checks finished lessons instead).
     */
    public void checkCanBuy(int level, int lessonsDone) throws LevelTooLowException, ItemLockedException {
        if (level < minLevel) {
            throw new LevelTooLowException("Reach level " + minLevel + " to buy " + name + ". You are level " + level + ".");
        }
    }

    /** Reads one line of shop_items.txt into the right subclass, or returns null when it is broken. */
    public static ShopItem fromLine(String line) {
        String[] f = TextFile.split(line);
        if (f.length != 8) {
            return null;
        }
        try {
            String id = f[1];
            String name = f[2];
            int price = Integer.parseInt(f[3]);
            int minLevel = Integer.parseInt(f[4]);
            int stock = Integer.parseInt(f[5]);
            int value = Integer.parseInt(f[6]);
            String text = f[7];
            if (price < 0 || minLevel < 1 || stock < 1 || value < 0) {
                return null;
            }
            switch (f[0]) {
                case "HINT":
                    return new HintItem(id, name, price, minLevel, stock, value, text);
                case "UPGRADE":
                    return new HintUpgradeItem(id, name, price, minLevel, stock, value, text);
                case "FLEE":
                    return new FleeItem(id, name, price, minLevel, stock, value, text);
                case "BOOST":
                    return new BoostItem(id, name, price, minLevel, stock, value, text);
                case "TUTOR":
                    return new TutorItem(id, name, price, minLevel, stock, value, text);
                default:
                    return null;
            }
        } catch (NumberFormatException e) {
            return null;
        }
    }

    /** The item's line in shop_items.txt. */
    public String toFileLine() {
        return typeCode() + "|" + id + "|" + name + "|" + price + "|" + minLevel + "|" + stockLimit + "|" + value + "|" + description;
    }

    /** "Hint scroll, 3 coins": the start of every describe(). */
    protected String priceTag() {
        return name + ", " + price + " coins";
    }

    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public int getPrice() {
        return price;
    }

    public void setPrice(int price) {
        this.price = price;
    }

    public int getMinLevel() {
        return minLevel;
    }

    public void setMinLevel(int minLevel) {
        this.minLevel = minLevel;
    }

    public int getStockLimit() {
        return stockLimit;
    }

    public void setStockLimit(int stockLimit) {
        this.stockLimit = stockLimit;
    }

    public int getValue() {
        return value;
    }

    public String getDescription() {
        return description;
    }
}
