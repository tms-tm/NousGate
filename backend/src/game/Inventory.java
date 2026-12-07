package game;

import core.TextFile;

/**
 * What every student holds: inventory.txt lines username|itemId|quantity, kept in three parallel
 * arrays with one counter. A row whose quantity drops to 0 stays, which is harmless and keeps the code short.
 */
public class Inventory {
    private String path;
    private String[] owners = new String[64];
    private String[] itemIds = new String[64];
    private int[] quantities = new int[64];
    private int count = 0;

    public Inventory(String path) {
        this.path = path;
        String[] lines = TextFile.readLines(path);
        for (int i = 0; i < lines.length; i++) {
            String[] f = TextFile.split(lines[i]);
            try {
                if (f.length == 3 && Integer.parseInt(f[2]) >= 0) {
                    add(f[0], f[1], Integer.parseInt(f[2]));
                    continue;
                }
            } catch (NumberFormatException e) {
                // falls through to the message below
            }
            System.out.println("Skipped a bad line in " + path + ": " + lines[i]);
        }
    }

    /** How many of an item a student holds (0 when none). */
    public synchronized int count(String username, String itemId) {
        int row = find(username, itemId);
        return row < 0 ? 0 : quantities[row];
    }

    /** Gives a student amount more of an item. Call save() afterwards. */
    public synchronized void add(String username, String itemId, int amount) {
        int row = find(username, itemId);
        if (row < 0) {
            if (count == owners.length) {
                grow();
            }
            row = count;
            owners[row] = username;
            itemIds[row] = itemId;
            quantities[row] = 0;
            count++;
        }
        quantities[row] = quantities[row] + amount;
    }

    /** Takes one of an item away, or throws when the student has none. Call save() afterwards. */
    public synchronized void take(String username, String itemId, String itemName) throws ItemNotOwnedException {
        int row = find(username, itemId);
        if (row < 0 || quantities[row] == 0) {
            throw new ItemNotOwnedException("You have no " + itemName + ". Buy one in the shop.");
        }
        quantities[row]--;
    }

    /**
     * Gives the free items of every level passed from levelBefore + 1 up to levelAfter
     * (perk code "FREE itemId amount" in game_rules.txt). Returns what was given, or "".
     */
    public synchronized String grantPerks(String username, GameRules rules, int levelBefore, int levelAfter) {
        String given = "";
        for (int level = levelBefore + 1; level <= levelAfter; level++) {
            String[] perk = rules.perkFor(level).split(" ");
            if (perk.length == 3 && perk[0].equals("FREE")) {
                try {
                    int amount = Integer.parseInt(perk[2]);
                    add(username, perk[1], amount);
                    given = given + (given.length() > 0 ? " " : "") + "Level " + level + " gift: " + rules.perkTextFor(level) + ".";
                } catch (NumberFormatException e) {
                    System.out.println("Bad perk in game_rules.txt for level " + level);
                }
            }
        }
        if (given.length() > 0) {
            save();
        }
        return given;
    }

    /** Rewrites inventory.txt. */
    public synchronized void save() {
        String[] lines = new String[count];
        for (int i = 0; i < count; i++) {
            lines[i] = owners[i] + "|" + itemIds[i] + "|" + quantities[i];
        }
        TextFile.writeLines(path, lines, count);
    }

    private int find(String username, String itemId) {
        for (int i = 0; i < count; i++) {
            if (owners[i].equals(username) && itemIds[i].equals(itemId)) {
                return i;
            }
        }
        return -1;
    }

    private void grow() {
        String[] o = new String[owners.length * 2];
        String[] it = new String[owners.length * 2];
        int[] q = new int[owners.length * 2];
        for (int i = 0; i < count; i++) {
            o[i] = owners[i];
            it[i] = itemIds[i];
            q[i] = quantities[i];
        }
        owners = o;
        itemIds = it;
        quantities = q;
    }
}
