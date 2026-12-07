package game;

import core.Student;

/**
 * Bit, the AI tutor (permanent). Unlocks Ask Bit. Instead of a minimum level it needs a number of
 * finished lesson concepts (value), so it overrides checkCanBuy with its own rule.
 */
public class TutorItem extends ShopItem {

    public TutorItem(String id, String name, int price, int minLevel, int stockLimit, int value, String description) {
        super(id, name, price, minLevel, stockLimit, value, description);
    }

    @Override
    public String typeCode() {
        return "TUTOR";
    }

    @Override
    public boolean isConsumable() {
        return false;
    }

    /** Bit is unlocked by studying: finished lesson concepts, not level. */
    @Override
    public void checkCanBuy(int level, int lessonsDone) throws ItemLockedException {
        if (lessonsDone < getValue()) {
            int left = getValue() - lessonsDone;
            throw new ItemLockedException("Finish " + left + " more lesson concept" + (left == 1 ? "" : "s") + " to unlock Bit.");
        }
    }

    @Override
    public String use(Student s) {
        return "Ask Bit is open. Pick a topic and ask one question at a time.";
    }

    @Override
    public String describe() {
        return priceTag() + ": unlocks Ask Bit, the AI tutor, for good. Needs " + getValue() + " finished lesson concepts.";
    }
}
