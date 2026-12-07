package game;

/** Thrown when a student tries to buy an item before reaching its minimum level. */
public class LevelTooLowException extends GameException {
    public LevelTooLowException(String message) {
        super(message);
    }
}
