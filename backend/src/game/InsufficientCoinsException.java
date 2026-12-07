package game;

/** Thrown when an item costs more coins than the student has. */
public class InsufficientCoinsException extends GameException {
    public InsufficientCoinsException(String message) {
        super(message);
    }
}
