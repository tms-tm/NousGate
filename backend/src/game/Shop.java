package game;

import core.Student;
import core.TextFile;
import core.UserManager;
import java.time.LocalDateTime;

/**
 * The items for sale, in a plain ShopItem[] array with a counter, loaded from shop_items.txt.
 * Buying and using items happen here, for both the text menu and the website.
 */
public class Shop {
    private ShopItem[] items = new ShopItem[8];
    private int count = 0;
    private String path;
    private String transactionsPath;
    private Inventory inventory;
    private GameRules rules;
    private UserManager users;

    /** Loads shop_items.txt. Broken lines are skipped with a message. */
    public Shop(String path, String transactionsPath, Inventory inventory, GameRules rules, UserManager users) {
        this.path = path;
        this.transactionsPath = transactionsPath;
        this.inventory = inventory;
        this.rules = rules;
        this.users = users;
        String[] lines = TextFile.readLines(path);
        for (int i = 0; i < lines.length; i++) {
            ShopItem item = ShopItem.fromLine(lines[i]);
            if (item == null) {
                System.out.println("Skipped a bad line in " + path + ": " + lines[i]);
                continue;
            }
            if (count == items.length) {
                ShopItem[] bigger = new ShopItem[items.length * 2];
                for (int j = 0; j < count; j++) {
                    bigger[j] = items[j];
                }
                items = bigger;
            }
            items[count] = item;
            count++;
        }
    }

    /** Every item, in a new array of exactly the right size. */
    public synchronized ShopItem[] getItems() {
        ShopItem[] list = new ShopItem[count];
        for (int i = 0; i < count; i++) {
            list[i] = items[i];
        }
        return list;
    }

    /** Finds an item by id, or null. */
    public synchronized ShopItem find(String id) {
        for (int i = 0; i < count; i++) {
            if (items[i].getId().equals(id)) {
                return items[i];
            }
        }
        return null;
    }

    /** The price this student pays: the level discount is taken off and rounded to the nearest coin. */
    public int priceFor(ShopItem item, Student s) {
        int percent = rules.discountFor(rules.levelFor(s.getXp()));
        return (item.getPrice() * (100 - percent) + 50) / 100;
    }

    /**
     * Throws the reason this student cannot buy the item now, or returns quietly when they can.
     * Order: the item's own rule (level or lessons), then the stock limit, then the coins.
     */
    public synchronized void checkPurchase(Student s, ShopItem item, int lessonsDone) throws GameException {
        item.checkCanBuy(rules.levelFor(s.getXp()), lessonsDone);
        int held = inventory.count(s.getUsername(), item.getId());
        if (!item.isConsumable() && (held > 0 || (item instanceof HintUpgradeItem && s.getHintLevel() >= item.getValue()))) {
            throw new ItemLimitReachedException("You already own " + item.getName() + ".");
        }
        if (held >= item.getStockLimit()) {
            throw new ItemLimitReachedException("You already hold " + held + " " + item.getName()
                    + (held == 1 ? "" : "s") + ", the most allowed. Use one first.");
        }
        int price = priceFor(item, s);
        if (s.getCoins() < price) {
            throw new InsufficientCoinsException(item.getName() + " costs " + price + " coins. You have "
                    + s.getCoins() + ". Answer quiz questions or finish lessons to earn more.");
        }
    }

    /**
     * Buys one item: checks everything, takes the coins, adds the item, saves, and logs the sale in
     * transactions.txt. A permanent item (an upgrade, Bit) takes effect at once. Returns a sentence for the player.
     */
    public synchronized String buy(Student s, String itemId, int lessonsDone) throws GameException {
        ShopItem item = find(itemId);
        if (item == null) {
            throw new GameException("There is no item called " + itemId + " in the shop.");
        }
        checkPurchase(s, item, lessonsDone);
        int price = priceFor(item, s);
        s.addCoins(-price);
        inventory.add(s.getUsername(), item.getId(), 1);
        String message = "You bought " + item.getName() + " for " + price + " coins.";
        if (!item.isConsumable()) {
            message = message + " " + item.use(s);
        }
        users.save();
        inventory.save();
        TextFile.appendLine(transactionsPath, LocalDateTime.now().withNano(0) + "|" + s.getUsername() + "|"
                + item.getId() + "|" + price + "|" + s.getCoins());
        return message;
    }

    /**
     * Uses one consumable (a hint scroll, Flee charm or Boost): takes it from the inventory and calls
     * the item's own use(). Returns the item's sentence.
     */
    public synchronized String useItem(Student s, String itemId) throws GameException {
        ShopItem item = find(itemId);
        if (item == null || !item.isConsumable()) {
            throw new GameException("That item is not one you can use up.");
        }
        inventory.take(s.getUsername(), item.getId(), item.getName());
        String message = item.use(s);
        users.save();
        inventory.save();
        return message;
    }

    /** True when the student owns a Bit tutor (any TutorItem in the shop). */
    public synchronized boolean hasTutor(Student s) {
        for (int i = 0; i < count; i++) {
            if (items[i] instanceof TutorItem && inventory.count(s.getUsername(), items[i].getId()) > 0) {
                return true;
            }
        }
        return false;
    }

    /** The first item of a type, such as the hint scroll (HINT) or the Flee charm (FLEE), or null. */
    public synchronized ShopItem findType(String typeCode) {
        for (int i = 0; i < count; i++) {
            if (items[i].typeCode().equals(typeCode)) {
                return items[i];
            }
        }
        return null;
    }

    public Inventory getInventory() {
        return inventory;
    }

    /** Rewrites shop_items.txt (after the admin changes a price, level or stock limit). */
    public synchronized void save() {
        String[] lines = new String[count];
        for (int i = 0; i < count; i++) {
            lines[i] = items[i].toFileLine();
        }
        TextFile.writeLines(path, lines, count);
    }
}
