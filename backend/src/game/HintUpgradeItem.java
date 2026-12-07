package game;

import core.Student;

/** A permanent upgrade: from now on every hint scroll crosses out more wrong options. value is the new hint level. */
public class HintUpgradeItem extends ShopItem {

    public HintUpgradeItem(String id, String name, int price, int minLevel, int stockLimit, int value, String description) {
        super(id, name, price, minLevel, stockLimit, value, description);
    }

    @Override
    public String typeCode() {
        return "UPGRADE";
    }

    @Override
    public boolean isConsumable() {
        return false;
    }

    /** Applied once, when bought. */
    @Override
    public String use(Student s) {
        s.setHintLevel(getValue());
        int removes = getValue() - 1;
        return "Your hint scrolls now cross out " + removes + " wrong option" + (removes == 1 ? "." : "s.");
    }

    @Override
    public String describe() {
        int removes = getValue() - 1;
        return priceTag() + ": every hint scroll also crosses out " + removes + " wrong option" + (removes == 1 ? "" : "s")
                + ". Yours for good. From level " + getMinLevel() + ".";
    }
}
