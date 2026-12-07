package game;

import core.Student;

/** A Flee charm (consumable): Flee shows the answer without breaking your streak. */
public class FleeItem extends ShopItem {

    public FleeItem(String id, String name, int price, int minLevel, int stockLimit, int value, String description) {
        super(id, name, price, minLevel, stockLimit, value, description);
    }

    @Override
    public String typeCode() {
        return "FLEE";
    }

    /** The streak itself is kept by QuizService.grade (keepStreak); this only reports it. */
    @Override
    public String use(Student s) {
        return "Your Flee charm keeps your streak of " + s.getStreak() + " safe.";
    }

    @Override
    public String describe() {
        return priceTag() + ": Flee shows the answer and your streak survives. Hold up to " + getStockLimit() + ".";
    }
}
