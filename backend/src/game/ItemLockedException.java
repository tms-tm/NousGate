package game;

/** Thrown when an item is still locked by its own rule (Bit needs enough finished lesson concepts). */
public class ItemLockedException extends GameException {
    public ItemLockedException(String message) {
        super(message);
    }
}
