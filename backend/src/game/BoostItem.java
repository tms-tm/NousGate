package game;

import core.Student;

/** A Boost (consumable): double coins for your next value answers. */
public class BoostItem extends ShopItem {

    public BoostItem(String id, String name, int price, int minLevel, int stockLimit, int value, String description) {
        super(id, name, price, minLevel, stockLimit, value, description);
    }

    @Override
    public String typeCode() {
        return "BOOST";
    }

    @Override
    public String use(Student s) {
        s.addBoost(getValue());
        return "Boost on: your next " + s.getBoostLeft() + " answers earn double coins.";
    }

    @Override
    public String describe() {
        return priceTag() + ": double coins for your next " + getValue() + " answers. From level " + getMinLevel() + ".";
    }
}
