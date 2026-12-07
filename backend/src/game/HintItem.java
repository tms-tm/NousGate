package game;

import core.Student;
import quiz.Question;
import quiz.QuestionBank;

/** A hint scroll (consumable): shows the question's hint, and with upgrades also removes wrong options. */
public class HintItem extends ShopItem {

    public HintItem(String id, String name, int price, int minLevel, int stockLimit, int value, String description) {
        super(id, name, price, minLevel, stockLimit, value, description);
    }

    @Override
    public String typeCode() {
        return "HINT";
    }

    @Override
    public String use(Student s) {
        int removes = s.getHintLevel() - 1;
        if (removes <= 0) {
            return "You read a hint scroll.";
        }
        return "You read a hint scroll. It also crosses out " + removes + " wrong option" + (removes == 1 ? "." : "s.");
    }

    @Override
    public String describe() {
        return priceTag() + ": shows the question's hint. Hint upgrades make it cross out wrong options too. Hold up to " + getStockLimit() + ".";
    }

    /**
     * Picks which wrong options a scroll crosses out: none at hint level 1, one at level 2, two at level 3.
     * They are chosen at random so the crossed-out options give nothing away.
     */
    public int[] optionsToRemove(Question q, int hintLevel) {
        int removes = Math.max(0, Math.min(hintLevel - 1, 2));
        int[] wrong = new int[3];
        int n = 0;
        for (int k = 0; k < 4; k++) {
            if (!q.isCorrect(k)) {
                wrong[n] = k;
                n++;
            }
        }
        QuestionBank.shuffle(wrong);
        int[] picked = new int[removes];
        for (int i = 0; i < removes; i++) {
            picked[i] = wrong[i];
        }
        return picked;
    }
}
