package game;

/** Thrown when a student already holds as many of an item as allowed (or already owns a permanent one). */
public class ItemLimitReachedException extends GameException {
    public ItemLimitReachedException(String message) {
        super(message);
    }
}
