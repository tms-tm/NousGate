package game;

/** Thrown when a student uses an item they do not have, or opens Ask Bit without the Bit tutor. */
public class ItemNotOwnedException extends GameException {
    public ItemNotOwnedException(String message) {
        super(message);
    }
}
