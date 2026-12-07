package game;

/**
 * The parent of every shop and item problem (not enough coins, level too low, item locked, limit
 * reached, item not owned). Callers that only need the message can catch this one type.
 */
public class GameException extends Exception {
    public GameException(String message) {
        super(message);
    }
}
